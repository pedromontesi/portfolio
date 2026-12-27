import { PiEnvelopeSimpleThin, PiGithubLogoThin, PiLinkedinLogoThin } from 'react-icons/pi';

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/pedromontesi', Icon: PiGithubLogoThin },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pedromontesi/', Icon: PiLinkedinLogoThin },
  { label: 'E-mail', href: 'mailto:joaopedromonteiro090@gmail.com', Icon: PiEnvelopeSimpleThin },
];

type SocialLinksProps = {
  className?: string;
};

export function SocialLinks({ className = '' }: SocialLinksProps) {
  return (
    <ul className={`flex gap-4 ${className}`}>
      {socialLinks.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel="me noopener noreferrer"
            aria-label={label}
            title={label}
            className="block transition-colors hover:text-primary focus-visible:text-primary"
          >
            <Icon size={36} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
