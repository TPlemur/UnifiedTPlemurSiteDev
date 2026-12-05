import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import defaultBoardImage from '../assets/clipboard/board.png';
import defaultClipImage from '../assets/clipboard/clip.png';
import './Carousel_stacked.css';

/** A card on the clipboard. No link: the stacked carousel has no click-through. */
export interface StackedCarouselItem {
  title: string;
  subtitle: string;
  image: string;
  /** Optional lighter image shown while the card is behind the top card. */
  previewImage?: string;
}

export interface CarouselStackedProps {
  items: StackedCarouselItem[];
  /** Board background (stretched to the 9:13 board). Defaults to src/assets/clipboard/board.png */
  boardImage?: string;
  /** Clip overlay, centred on the board's top edge. Defaults to src/assets/clipboard/clip.png */
  clipImage?: string;
  /** Optional text shown beside the clipboard when the screen is wide enough (above it otherwise). */
  children?: ReactNode;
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
}: CarouselStackedProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  /** Where the top card was released, so the tuck animation starts from there. */
  const [exitFrom, setExitFrom] = useState({ x: 0, y: 0 });

  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const didMove = useRef(false);
  const timeoutRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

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

        <div className="stacked-carousel__stack">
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
                <div className="stacked-carousel__media">
                  <img
                    src={isFront || slot === 'exiting' ? item.image : item.previewImage ?? item.image}
                    alt=""
                    draggable={false}
                  />
                </div>
                <div className="stacked-carousel__content">
                  <p>{item.subtitle}</p>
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
