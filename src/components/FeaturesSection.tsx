import React from 'react';
import { featureCards } from '../data/landingData';

export const FeaturesSection: React.FC = () => {
  return (
    <section className="content-section" id="features">
      <div className="section-heading reveal">
        <p className="kicker">Why it stands out</p>
        <h2>Most chess apps optimize for screens. BTChess optimizes for the room.</h2>
      </div>

      <div className="feature-grid">
        {featureCards.map((card) => (
          <article className="feature-card reveal" key={card.title}>
            <p className="feature-eyebrow">{card.eyebrow}</p>
            <h3>{card.title}</h3>
            <p>{card.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
};
