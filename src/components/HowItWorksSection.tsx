import React from 'react';
import { steps } from '../data/landingData';

export const HowItWorksSection: React.FC = () => {
  return (
    <section className="content-section split-section" id="how-it-works">
      <div className="section-heading reveal">
        <p className="kicker">How it works</p>
        <h2>Three moves from curiosity to a real match.</h2>
      </div>

      <div className="steps-panel reveal">
        {steps.map((step) => (
          <article className="step-row" key={step.number}>
            <span className="step-number">{step.number}</span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
