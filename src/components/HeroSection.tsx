import React from 'react';
import { DeviceStack } from './DeviceStack';

export const HeroSection: React.FC = () => {
  return (
    <section className="hero section-grid">
      <div className="hero-copy reveal">
        <p className="kicker">Android + iOS • Bluetooth only • No internet required</p>
        <h1>Turn any room into a chess arena.</h1>
        <p className="hero-text">
          BTChess is a mobile chess app for moments that should feel immediate.
          A live match that starts the second Bluetooth does its job.
        </p>

        <div className="hero-actions">
          <a
            className="button button-primary"
            href="https://github.com/KaitoJD/btchess/releases"
            target="_blank"
            rel="noreferrer"
          >
            Download the release
          </a>
          <a className="button button-secondary" href="#how-it-works">
            See how it works
          </a>
        </div>
      </div>

      <DeviceStack />
    </section>
  );
};
