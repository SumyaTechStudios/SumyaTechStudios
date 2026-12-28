'use client';

import DoodleCrewFooter from '@/components/ui/doodle-crew-footer';

export function Footer() {
  return (
    <DoodleCrewFooter
      wordmark="SUMYA"
      brand="Sumya Tech Studios"
      blurb="We craft bespoke websites, interactive digital experiences, and memorable wedding e-invitations."
      tagline="Turning ideas into digital craft—one pixel at a time."
      columns={[
        {
          title: 'Services',
          links: [
            { label: 'All Services', href: '/services' },
            { label: 'Wedding E-Invitations', href: '/wedding-invitations' },
            { label: 'Best Wedding Invite Designers', href: '/best-wedding-invite-website-designers' },
            { label: 'Web Development', href: '/services/web-development' },
            { label: 'Our Work', href: '/#work' },
          ],
        },
        {
          title: 'Studio',
          links: [
            { label: 'About', href: '/#about' },
            { label: 'Process', href: '/#process' },
            { label: 'FAQ', href: '/#faq' },
            { label: 'Tiruppur & Tamil Nadu', href: '/locations/tiruppur' },
            { label: 'Contact', href: '/#contact' },
          ],
        },
      ]}
      actions={[
        { label: 'Wedding E-Invites', href: '/wedding-invitations', icon: 'heart', variant: 'outline' },
        { label: 'Start a Project', href: '/#contact', icon: 'sparkle', variant: 'solid' },
      ]}
      copyright={`© ${new Date().getFullYear()} Sumya Tech Studios. All rights reserved.`}
      legal={[
        { label: 'Services', href: '/services' },
        { label: 'E-Invites', href: '/best-wedding-invite-website-designers' },
      ]}
      socials={[
        { label: 'Instagram', href: 'https://www.instagram.com/sumya.web.studio?igsi=ejlhYzg2dWliaDh4&utm_source=qr' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sumya-web-studio-undefined-0961aa434/' },
        { label: 'Email', href: 'mailto:info@sumyatechstudios.in' },
      ]}
      crew={[
        { kind: 'yeti', letter: 0, seat: 'front', offset: -0.25, name: 'Bruno', says: 'Welcome to Sumya!' },
        { kind: 'bird', letter: 1, seat: 'top', offset: 0.02, name: 'Pip', says: 'Check out our E-Invites!' },
        { kind: 'kid', letter: 2, seat: 'top', offset: 0, name: 'Juno', says: 'Best seat in the studio.' },
        { kind: 'ghost', letter: 3, seat: 'behind', offset: 0, name: 'Boo', says: 'Boo! Need a website?' },
        { kind: 'cat', letter: 4, seat: 'front', offset: 0.35, flip: true, name: 'Patch', says: 'Nice cursor.' },
      ]}
      preset="auto"
      palette={{ accent: '#7c3aed' }}
    />
  );
}
