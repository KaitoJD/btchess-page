import React from 'react';
import { notes } from '../data/landingData';

export const NotesSection: React.FC = () => {
  return (
    <section className="content-section notes-section" id="notes">
      <div className="section-heading reveal">
        <p className="kicker">Engineering notes</p>
        <h2>A solution that reads like a changelog — but arrives like a campaign.</h2>
      </div>

      <div className="notes-grid">
        <article className="notes-card reveal">
          <h3>Recent direction</h3>
          <ul>
            {notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </article>

        <article className="notes-card reveal notes-card-accent">
          <h3>Release promise</h3>
          <p>
            BTChess is built to feel immediate, memorable, and a little futuristic.
            That first impression should make people want to try it, not just understand it.
          </p>
          <a
            className="button button-primary button-inline"
            href="https://github.com/KaitoJD/btchess/releases"
            target="_blank"
            rel="noreferrer"
          >
            Get BTChess
          </a>
        </article>

        <article className="notes-card reveal notes-card-highlight">
          <h3>Open source & contributions</h3>
          <p>
            BTChess is an open source project and we welcome everyone to contribute.
            Whether you're fixing bugs, adding features, or improving the experience,
            your ideas and efforts help make BTChess better for everyone.
          </p>
          <a
            className="button button-primary button-inline"
            href="https://github.com/KaitoJD/btchess"
            target="_blank"
            rel="noreferrer"
          >
            Contribute on GitHub
          </a>
        </article>
      </div>
    </section>
  );
};
