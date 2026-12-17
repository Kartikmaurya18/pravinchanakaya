import React from 'react';

/** Heading on the left and its text on the right. On phones the text goes below. */
export function Block({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <div className="block">
      <h2>{heading}</h2>
      <div className="block-body">{children}</div>
    </div>
  );
}
