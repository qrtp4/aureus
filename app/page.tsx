import Image from 'next/image';
import Link from 'next/link';
import PalaceNav from '@/components/PalaceNav';

export default function PalacePage() {
  return (
    <>
      <PalaceNav current="/" />
      <main className="relative isolate flex min-h-[78svh] items-center overflow-hidden">
        <Image src="/ChatGPT Image 10 мар. 2026 г., 22_11_29.png" alt="" fill priority sizes="100vw"
          className="-z-20 object-cover object-center" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/75 to-black/20" />
        <div className="mx-auto w-full max-w-6xl px-5 py-24">
          <p className="mb-5 text-sm tracking-[0.3em] text-gold">Aureus Genesis</p>
          <h1 className="max-w-3xl text-5xl font-bold leading-tight text-white sm:text-7xl">Solomon Palace</h1>
          <p className="mt-6 max-w-lg font-playfair text-lg leading-relaxed text-stone-200">
            Discover the Genesis warriors, explore the collection and visit the Media Floor.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 text-sm">
            <Link href="/mint" className="btn-gold">Explore the collection</Link>
            <Link href="/media" className="btn-outline-gold">Visit Media Floor</Link>
          </div>
        </div>
      </main>
    </>
  );
}
