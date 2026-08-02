import React from 'react';
import { withBaseUrl } from '../utils/url';

export const DeviceStack: React.FC = () => {
  return (
    <div className="hero-visual reveal" aria-label="BTChess product preview">
      <div className="device-stack">
        <article className="device-card device-card-back">
          <img
            src={withBaseUrl('gamehistory.webp')}
            alt="BTChess game history view showing past matches"
            className="device-art device-screenshot-image"
          />
        </article>

        <article className="device-card device-card-front">
          <img
            src={withBaseUrl('localgame.webp')}
            alt="BTChess local game interface showing live chess board"
            className="device-art device-screenshot-image"
          />
        </article>
      </div>
    </div>
  );
};
