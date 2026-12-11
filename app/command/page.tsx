import Link from 'next/link';
import PalaceNav from '@/components/PalaceNav';

const sections = [
  { title: 'Genesis Mint', description: 'View the collection, connect a Polygon wallet and check mint availability.', href: '/mint' },
  { title: 'Media Floor', description: 'Watch the trailer and check availability of the palace guide.', href: '/media' },
];

export default function CommandCenter() {
  return (
    <>
      <PalaceNav current="/command" />
      <main className="mx-auto max-w-6xl px-5 py-16">
        <h1 className="mb-4 text-5xl font-bold text-gold">Command Center</h1>
        <p className="mb-10 font-playfair text-stone-300">Find the public tools for Aureus Genesis.</p>
        <div className="grid gap-6 sm:grid-cols-2">
          {sections.map(({ title, description, href }) => (
            <Link key={href} href={href} className="glass-card block rounded-lg p-6 hover:border-gold">
              <h2 className="mb-2 text-xl font-bold text-gold">{title} →</h2>
              <p className="font-playfair text-stone-300">{description}</p>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
