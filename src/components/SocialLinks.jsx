function SocialIcon({ label }) {
  switch (label) {
    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2C6.48 2 2 6.58 2 12.22c0 4.5 2.87 8.32 6.84 9.66.5.09.68-.22.68-.49 0-.24-.01-1.03-.01-1.87-2.78.62-3.37-1.21-3.37-1.21-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.64-1.37-2.22-.26-4.55-1.14-4.55-5.08 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.82c.85 0 1.71.12 2.5.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.95-2.33 4.82-4.56 5.07.36.32.68.95.68 1.92 0 1.39-.01 2.5-.01 2.84 0 .27.18.59.69.49A10.23 10.23 0 0 0 22 12.22C22 6.58 17.52 2 12 2Z"
          />
        </svg>
      );
    case 'LinkedIn':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M6.94 8.5a1.56 1.56 0 1 1 0-3.12 1.56 1.56 0 0 1 0 3.12ZM8.5 10.06H5.38V20h3.12v-9.94Zm4.98 0h-2.99V20h3.12v-5.21c0-2.9 3.78-3.17 3.78 0V20h3.11v-6.29c0-4.9-5.5-4.72-6.9-2.31v-1.34ZM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Z"
          />
        </svg>
      );
    case 'Fiverr':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M13.42 8.25h2.08V5.83h-2.08c-2.34 0-4 1.72-4 4.17v1.5H7.33v2.42h2.09v4.25h2.5v-4.25h3.58V11.5h-3.58v-1.33c0-1.13.62-1.92 1.5-1.92Zm1.9 9.92a1.52 1.52 0 1 1 0-3.04 1.52 1.52 0 0 1 0 3.04ZM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Z"
          />
        </svg>
      );
    case 'Email':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v.41l8 4.89 8-4.89V7l-8 4.89L4 7.01ZM20 17V9.76l-7.48 4.57a1 1 0 0 1-1.04 0L4 9.76V17h16Z"
          />
        </svg>
      );
    default:
      return null;
  }
}

function SocialLinks({ links, className, iconClassName, showLabels = false }) {
  return (
    <div className={className}>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target={link.href.startsWith('mailto:') ? undefined : '_blank'}
          rel={link.href.startsWith('mailto:') ? undefined : 'noreferrer'}
          aria-label={link.label}
          title={link.label}
          className={iconClassName}
        >
          <SocialIcon label={link.label} />
          {showLabels && <span>{link.label}</span>}
        </a>
      ))}
    </div>
  );
}

export default SocialLinks;
