import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {profile} from '@site/src/data/profile';

const columns = [
  {
    title: 'Explore',
    links: [
      {label: 'Problems I’ve worked on', to: '/work'},
      {label: 'Architecture & Engineering', to: '/library'},
      {label: 'What I’m building', to: '/building'},
      {label: 'Research', to: '/research'},
      {label: 'Perspectives', to: '/perspectives'},
      {label: 'Templates & playbooks', to: '/templates'},
    ],
  },
  {
    title: 'Library',
    links: [
      {label: 'Platform Engineering', to: '/library/platform-engineering'},
      {label: 'Identity', to: '/library/identity'},
      {label: 'AI Architecture', to: '/library/ai-architecture'},
      {label: 'AI Security', to: '/library/ai-security'},
      {label: 'Engineering reference', to: '/engineering'},
    ],
  },
  {
    title: 'Connect',
    links: [
      {label: 'GitHub', href: profile.links.github},
      {label: 'LinkedIn', href: profile.links.linkedin},
      {label: 'Email', href: `mailto:${profile.email}`},
      {label: 'Résumé', to: '/resume'},
    ],
  },
];

export default function Footer(): ReactNode {
  const year = new Date().getFullYear();

  return (
    <footer className="eb-footer">
      <div className="eb-footer__inner">
        <div className="eb-footer__top">
          <div>
            <Link className="eb-footer__brand" to="/">
              <img src="/img/logo-mark.svg" alt="" width={26} height={26} />
              eigenbytes.
            </Link>
            <p className="eb-footer__tagline">
              Architect. Engineer. Builder. Enterprise platforms across identity, platform
              engineering and artificial intelligence.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <div className="eb-footer__col-title">{column.title}</div>
              <ul className="eb-footer__links">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {'to' in link && link.to ? (
                      <Link to={link.to}>{link.label}</Link>
                    ) : (
                      <a
                        href={link.href}
                        target={link.href?.startsWith('http') ? '_blank' : undefined}
                        rel={link.href?.startsWith('http') ? 'noopener noreferrer' : undefined}>
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="eb-footer__bottom">
          <span>
            © {year} {profile.name}. All rights reserved.
          </span>
          <span className="eb-footer__status">
            <span className="eb-footer__dot" />
            Built with Docusaurus · Hosted at eigenbytes.com
          </span>
        </div>
      </div>
    </footer>
  );
}
