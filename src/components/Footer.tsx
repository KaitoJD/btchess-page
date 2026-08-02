import React from 'react';
import { EnvelopeSimple, FacebookLogo, GithubLogo, LinkedinLogo } from '@phosphor-icons/react';

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <p className="footer-copy">&copy; {new Date().getFullYear()} Nguyen Sy Nguyen. All right reserved.</p>
      <div className="footer-contact-list" aria-label="Contact links">
        <a
          className="footer-contact-button"
          href="mailto:contact.nguyensynguyen@gmail.com"
          aria-label="Send email to Nguyen Sy Nguyen"
        >
          <EnvelopeSimple aria-hidden="true" size={20} weight="fill" />
        </a>

        <a
          className="footer-contact-button"
          href="https://www.linkedin.com/in/nguyensynguyen/"
          target="_blank"
          rel="noreferrer"
          aria-label="Open LinkedIn profile"
        >
          <LinkedinLogo aria-hidden="true" size={20} weight="fill" />
        </a>

        <a
          className="footer-contact-button"
          href="https://github.com/KaitoJD/"
          target="_blank"
          rel="noreferrer"
          aria-label="Open GitHub profile"
        >
          <GithubLogo aria-hidden="true" size={20} weight="fill" />
        </a>

        <a
          className="footer-contact-button"
          href="https://www.facebook.com/kaito.dev/"
          target="_blank"
          rel="noreferrer"
          aria-label="Open Facebook profile"
        >
          <FacebookLogo aria-hidden="true" size={20} weight="fill" />
        </a>
      </div>
    </footer>
  );
};
