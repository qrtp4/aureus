import Link from 'next/link';

const sections = [
  { href: '/', label: 'Palace' },
  { href: '/mint', label: 'Mint' },
  { href: '/media', label: 'Media' },
  { href: '/command', label: 'Command' },
];

export default function PalaceNav({ current }: { current: string }) {
  return (
    <header className="relative z-20 border-b border-gold/20 bg-black/90">
      <nav aria-label="Palace" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-5">
        <Link href="/" className="text-xl tracking-[0.2em] text-gold">Aureus</Link>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-stone-300">
          {sections.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={current === href ? 'page' : undefined}
              className={current === href ? 'text-gold' : 'hover:text-gold'}>
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
