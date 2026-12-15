// Shared building blocks for the individual project pages (migrated from the old static site).
// Mirrors the layout used on the Vines page: MUI tabs, each tab holding a text list beside media.

import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import './ProjectPage.css';
import { useRememberedSelection } from './useRememberedSelection';

export interface ProjectTab {
  label: string;
  content: React.ReactNode;
}

/**
 * Full-width tab bar, styled the same as the Vines page tabs.
 * Remembers the open tab across navigation (see useRememberedSelection).
 */
export function ProjectTabs({ tabs, ariaLabel }: { tabs: ProjectTab[]; ariaLabel: string }) {
  const [value, setValue] = useRememberedSelection(
    'tab',
    tabs.map((tab) => tab.label),
  );
  const idBase = ariaLabel.replace(/\s+/g, '-');

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs
          value={value}
          onChange={(_event, newValue: number) => setValue(newValue)}
          textColor="secondary"
          indicatorColor="secondary"
          variant="scrollable"
          scrollButtons="auto"
          aria-label={ariaLabel}
        >
          {tabs.map((tab, index) => (
            <Tab
              key={tab.label}
              label={tab.label}
              id={`${idBase}-tab-${index}`}
              aria-controls={`${idBase}-tabpanel-${index}`}
            />
          ))}
        </Tabs>
      </Box>
      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          role="tabpanel"
          hidden={value !== index}
          id={`${idBase}-tabpanel-${index}`}
          aria-labelledby={`${idBase}-tab-${index}`}
        >
          {value === index && <Box sx={{ p: 3 }}>{tab.content}</Box>}
        </div>
      ))}
    </Box>
  );
}

/** Page title block, used at the top of every project page. */
export function ProjectHeader({ title, tagline }: { title: string; tagline?: string }) {
  return (
    <section id="content" className="project-header">
      <h1>{title}</h1>
      {tagline && <p>{tagline}</p>}
    </section>
  );
}

/** Text on the left (1/3), media on the right (2/3); stacks on narrow screens. */
export function TextWithMedia({ children, media }: { children: React.ReactNode; media: React.ReactNode }) {
  return (
    <div className="project-layout">
      <div className="project-layout__text">{children}</div>
      <div className="project-layout__media">{media}</div>
    </div>
  );
}

/** Responsive iframe for playable web builds, YouTube videos and PDFs. */
export function Embed({
  src,
  title,
  ratio = '16 / 9',
}: {
  src: string;
  title: string;
  /** CSS aspect-ratio value, e.g. '16 / 9' or '3 / 4'. */
  ratio?: string;
}) {
  return (
    <div className="project-embed" style={{ aspectRatio: ratio }}>
      <iframe
        src={src}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
      />
    </div>
  );
}

export interface ProjectLink {
  kind: 'github' | 'itch' | 'play' | 'store' | 'download';
  href: string;
  label?: string;
}

const DEFAULT_LABELS: Record<ProjectLink['kind'], string> = {
  github: 'GitHub',
  itch: 'itch.io',
  play: 'Play',
  store: 'Store',
  download: 'Download',
};

/** Row of external links, styled like the footer link buttons. */
export function ProjectLinks({ links }: { links: ProjectLink[] }) {
  return (
    <div className="project-links">
      {links.map((link) => (
        <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
          {link.kind === 'github' && (
            <svg className="project-links__icon" role="presentation" aria-hidden="true">
              <use href="/sprite.svg#github-icon"></use>
            </svg>
          )}
          {link.label ?? DEFAULT_LABELS[link.kind]}
        </a>
      ))}
    </div>
  );
}
