import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import defaultBoardImage from '../assets/clipboard/board.webp';
import defaultClipImage from '../assets/clipboard/clip.webp';
import './Carousel_stacked.css';
import Media from './Media';
import { useCarouselMemory } from './useCarouselMemory';

/**
 * A page on the clipboard. No link: the stacked carousel has no click-through.
 *
 * Text: give `subtitle` (plain text) or `body` (formatted JSX: paragraphs, lists, bold...).
 * Media: give `image` (one picture, GIF or MP4) or `media` (any JSX: a <video>, a <CarouselGallery>...),
 * shown in the same 16:9 frame. Leave both out for a text-only page.
 */
export interface StackedCarouselItem {
  /** Required: shown at the top of the page, and used to remember the current page. */
  title: string;
  /** Plain-text description. Ignored if `body` is given. */
  subtitle?: string;
  /** Formatted description, used instead of `subtitle`. */
  body?: ReactNode;
  /** A single image, GIF or MP4 (MP4s loop silently like a GIF). Ignored if `media` is given. */
  image?: string;
  /** Optional lighter image shown while the page is behind the top page (with `image` only). */
  previewImage?: string;
  /**
   * Custom media, used instead of `image`. Videos only play while their page is on top:
   * use <video src={...} autoPlay muted loop playsInline /> (no `controls`).
   */
  media?: ReactNode;
}

/** Several images side by side in a page's media frame (4 images make a 2x2 grid). */
export function CarouselGallery({ images }: { images: string[] }) {
  const columns = images.length === 4 ? 2 : images.length;
  return (
    <div className="stacked-carousel__gallery" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
      {images.map((src, index) => (
        <Media key={index} src={src} />
      ))}
    </div>
  );
}

export interface CarouselStackedProps {
  items: StackedCarouselItem[];
  /** Board background (stretched to the 9:13 board). Defaults to src/assets/clipboard/board.png */
  boardImage?: string;
  /** Clip overlay, centred on the board's top edge. Defaults to src/assets/clipboard/clip.png */
  clipImage?: string;
  /** Optional text shown beside the clipboard when the screen is wide enough (above it otherwise). */
  children?: ReactNode;
  /** Optional key for remembering the current card; see useCarouselMemory. */
  storageKey?: string;
}

type Slot = 'front' | 'middle' | 'back' | 'hidden' | 'exiting';

/** Keep in sync with --stacked-exit-duration in Carousel_stacked.css */
const EXIT_MS = 800;
/** How far (px) the top card must be pulled down before it is torn off. */
const PULL_THRESHOLD = 90;
/** Movement under this (px) counts as a tap rather than a drag. */
const TAP_SLOP = 6;

const SLOT_BY_OFFSET: Slot[] = ['front', 'middle', 'back', 'hidden'];

/**
 * Clipboard-style carousel: cards are stacked vertically with the active card on top.
 * Rotates in one direction only — pull (or tap) the top card off the bottom; it tucks
 * back up under the stack while the next card moves up to take its place. No click-through navigation.
 */
function CarouselStacked({
  items,
  boardImage = defaultBoardImage,
  clipImage = defaultClipImage,
  children,
  storageKey,
}: CarouselStackedProps) {
  const [activeIndex, setActiveIndex] = useCarouselMemory(
    items.map((item) => item.title),
    storageKey,
  );
  const [isExiting, setIsExiting] = useState(false);
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  /** Where the top card was released, so the tuck animation starts from there. */
  const [exitFrom, setExitFrom] = useState({ x: 0, y: 0 });

  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const didMove = useRef(false);
  const timeoutRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

  // Only videos on the top page play; the rest are paused while they wait in the stack.
  const stackRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    stackRef.current?.querySelectorAll<HTMLElement>('.stacked-carousel__card').forEach((card) => {
      const onTop = card.classList.contains('stacked-carousel__card--front');
      card.querySelectorAll('video').forEach((video) => {
        if (!onTop) video.pause();
        else if (video.autoplay) video.play().catch(() => {}); // blocked autoplay: just stay paused
      });
    });
  });

  const count = items.length;
  const canRotate = count > 1;

  const advance = (from = { x: 0, y: 0 }) => {
    if (!canRotate || isExiting) return;
    setExitFrom(from);
    setIsExiting(true);
    timeoutRef.current = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % count);
      setIsExiting(false);
    }, EXIT_MS);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!canRotate || isExiting || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStart.current = { x: event.clientX, y: event.clientY };
    didMove.current = false;
    setDrag({ x: 0, y: 0 });
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragStart.current) return;
    const dx = event.clientX - dragStart.current.x;
    const dy = event.clientY - dragStart.current.y;
    if (Math.hypot(dx, dy) > TAP_SLOP) didMove.current = true;
    // Only allow pulling downwards; resist pulling up.
    setDrag({ x: dx * 0.6, y: dy > 0 ? dy : dy * 0.2 });
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>, cancelled: boolean) => {
    if (!dragStart.current) return;
    const dx = event.clientX - dragStart.current.x;
    const dy = event.clientY - dragStart.current.y;
    dragStart.current = null;
    setDrag(null);
    if (cancelled) return;
    if (!didMove.current || dy > PULL_THRESHOLD) {
      advance(didMove.current ? { x: dx * 0.6, y: Math.max(dy, 0) } : undefined);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      advance();
    }
  };

  if (count === 0) return null;

  // Work out which slot each item is in. During the exit animation everything
  // below the top card has already shifted up one slot.
  const cards: { index: number; slot: Slot }[] = [];
  items.forEach((_, index) => {
    let offset = (index - activeIndex + count) % count;
    if (isExiting) {
      if (offset === 0) {
        cards.push({ index, slot: 'exiting' });
        return;
      }
      offset -= 1;
    }
    if (offset < SLOT_BY_OFFSET.length) cards.push({ index, slot: SLOT_BY_OFFSET[offset] });
  });

  const current = items[activeIndex];

  const carousel = (
    <div className="stacked-carousel" role="group" aria-roledescription="carousel" aria-label="Project highlights">
      <div
        className="stacked-carousel__board"
        style={{ backgroundImage: `url(${boardImage})` }}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label="Press the down arrow to show the next card"
      >
        <img className="stacked-carousel__clip" src={clipImage} alt="" aria-hidden="true" draggable={false} />

        <div className="stacked-carousel__stack" ref={stackRef}>
          {cards.map(({ index, slot }) => {
            const item = items[index];
            const isFront = slot === 'front';
            const isDragging = isFront && drag !== null;

            let style: CSSProperties | undefined;
            if (isDragging) {
              style = { transform: `translate(${drag.x}px, ${drag.y}px) rotate(${drag.x * 0.03}deg)` };
            } else if (slot === 'exiting') {
              style = {
                '--start-x': `${exitFrom.x}px`,
                '--start-y': `${exitFrom.y}px`,
                '--start-rot': `${exitFrom.x * 0.03}deg`,
                '--exit-x': `${exitFrom.x}px`,
                '--exit-rot': `${exitFrom.x === 0 ? -3 : exitFrom.x * 0.04}deg`,
              } as CSSProperties;
            }

            return (
              <div
                key={index}
                className={`stacked-carousel__card stacked-carousel__card--${slot}${isDragging ? ' stacked-carousel__card--dragging' : ''}`}
                style={style}
                aria-hidden={!isFront}
                onPointerDown={isFront ? handlePointerDown : undefined}
                onPointerMove={isFront ? handlePointerMove : undefined}
                onPointerUp={isFront ? (event) => endDrag(event, false) : undefined}
                onPointerCancel={isFront ? (event) => endDrag(event, true) : undefined}
              >
                <div className="stacked-carousel__title">
                  <h3>{item.title}</h3>
                </div>
                {item.media !== undefined ? (
                  <div className="stacked-carousel__media stacked-carousel__media--custom">{item.media}</div>
                ) : (
                  item.image && (
                    <div className="stacked-carousel__media">
                      <Media
                        src={isFront || slot === 'exiting' ? item.image : item.previewImage ?? item.image}
                        playing={isFront}
                      />
                    </div>
                  )
                )}
                <div className="stacked-carousel__content">
                  {item.body !== undefined
                    ? typeof item.body === 'string'
                      ? <p>{item.body}</p>
                      : item.body
                    : item.subtitle && <p>{item.subtitle}</p>}
                </div>
                <div className="stacked-carousel__page" aria-hidden="true">
                  Page {index + 1}/{count}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="stacked-carousel__footer">
        {/* Page number is shown on each card; this just announces changes to screen readers */}
        <span className="visually-hidden" aria-live="polite">
          {current.title}, page {activeIndex + 1} of {count}
        </span>
        {canRotate && (
          <button type="button" className="stacked-carousel__next" onClick={() => advance()} disabled={isExiting}>
            Next ↓
          </button>
        )}
      </div>
      {canRotate && <p className="stacked-carousel__hint">Pull the top card down (or tap it) to flip to the next one.</p>}
    </div>
  );

  if (!children) return carousel;

  return (
    <div className="stacked-carousel-layout">
      <div className="stacked-carousel-layout__text">{children}</div>
      {carousel}
    </div>
  );
}

export default CarouselStacked;
