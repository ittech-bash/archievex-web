import Link from 'next/link';
import Container from './Container';

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#F8FAFC]/10 bg-[#020617] py-8">
      <Container className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-[#94A3B8]">
          © 2026 ArchieVex. Trusted Digital Business Assistant.
        </p>

        <div className="flex flex-wrap items-center gap-4 text-sm text-[#94A3B8]">
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition-colors duration-300 hover:text-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020617]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </Container>
    </footer>
  );
}
