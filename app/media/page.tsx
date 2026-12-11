import Link from 'next/link';
import PalaceNav from '@/components/PalaceNav';

function httpsUrl(value: string | undefined) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

export default function MediaFloor() {
  const trailer = httpsUrl(process.env.AUREUS_TRAILER_URL) ?? "/media/aureus-trailer.mp4";
  const guide = httpsUrl(process.env.AUREUS_GUIDE_URL);

  return (
    <>
      <PalaceNav current="/media" />
      <main className="mx-auto max-w-6xl px-5 py-16">
        <h1 className="mb-10 text-5xl font-bold text-gold">Media Floor</h1>
        <div className="grid gap-8 lg:grid-cols-[3fr_2fr]">
          <section aria-labelledby="trailer-title">
            <div className="relative aspect-video overflow-hidden rounded-lg border border-gold/20 bg-stone-950">
              <video src={trailer} controls playsInline preload="metadata"
                poster="/ChatGPT Image 10 мар. 2026 г., 22_11_29.png"
                aria-label="Aureus Genesis trailer" className="h-full w-full" />
            </div>
            <h2 id="trailer-title" className="mt-5 text-xl text-gold">Aureus Genesis trailer</h2>
          </section>
          <section className="glass-card rounded-lg p-7" aria-labelledby="guide-title">
            <h2 id="guide-title" className="text-2xl text-gold">Palace guide</h2>
            <p className="mt-4 font-playfair leading-relaxed text-stone-300">
              Explore the Genesis collection and learn how the mint works.
            </p>
            {guide ? (
              <a href={guide} target="_blank" rel="noopener noreferrer" className="btn-gold mt-6 text-sm">
                Talk to the AI guide ↗
              </a>
            ) : (
              <p className="mt-6 font-playfair text-stone-300">The live video guide is currently unavailable.</p>
            )}
            <Link href="/mint#faq" className="mt-6 block text-sm text-gold underline">Read the mint FAQ</Link>
          </section>
        </div>
      </main>
    </>
  );
}
