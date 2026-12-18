import React from 'react';
import { ICONS, IconName } from './icons';

export interface IconItem {
  icon: IconName;
  title: string;
  text?: string;
}

/** A grid of cards, each with an icon. An item without text is a short label rather than a heading. */
export function IconCards({ items, columns = 2 }: { items: IconItem[]; columns?: 2 | 3 | 4 }) {
  return (
    <ul className={`features features-${columns}`}>
      {items.map(({ icon, title, text }) => {
        const Icon = ICONS[icon];
        return (
          <li key={title}>
            <span className="icon-badge" aria-hidden="true">
              <Icon />
            </span>
            <div>
              {text ? <h3>{title}</h3> : <p className="feature-name">{title}</p>}
              {text && <p>{text}</p>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** Numbered steps, each with an icon, side by side on wider screens. */
export function IconSteps({ items }: { items: (IconItem & { text: string })[] }) {
  return (
    <ol className="process">
      {items.map(({ icon, title, text }) => {
        const Icon = ICONS[icon];
        return (
          <li key={title}>
            <span className="icon-badge" aria-hidden="true">
              <Icon />
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        );
      })}
    </ol>
  );
}

/** Heading with a short line beside it, at the top of a section. */
export function SectionHead({ heading, intro }: { heading: string; intro?: string }) {
  return (
    <div className="section-head">
      <h2>{heading}</h2>
      {intro && <p className="lead">{intro}</p>}
    </div>
  );
}
