import Image from "next/image";

export default function LandingPage() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Background photo */}
      <Image
        src="https://images.unsplash.com/photo-1765047625382-36c20fab312b?fm=jpg&q=80&w=2400&auto=format&fit=crop"
        alt="Snowy mountain landscape at sunset with dramatic clouds"
        fill
        priority
        className="object-cover mask-b-from-50%"
      />

      {/* Bottom scrim for text legibility */}
      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-black/30" />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-6 md:px-12">
        <span className="font-display text-lg tracking-wide text-white">
          Aperture
        </span>
        <div className="hidden items-center gap-8 text-sm text-white/80 md:flex">
          <a href="#" className="hover:text-white">
            Work
          </a>
          <a href="#" className="hover:text-white">
            About
          </a>
          <a href="#" className="hover:text-white">
            Contact
          </a>
        </div>
        <button className="rounded-full border border-white/30 px-4 py-1.5 text-sm text-white transition hover:bg-white hover:text-black">
          Get started
        </button>
      </nav>

      {/* Hero content */}
      <div className="relative z-10 flex min-h-[calc(100vh-250px)] flex-col justify-end px-6  md:px-12 md:pb-24">
        <p className="mb-3 text-sm  pl-3 uppercase tracking-[0.2em] text-white/60">
          Alpstein Range, Switzerland
        </p>
        <h1 className="font-display max-w-2xl text-4xl font-medium leading-[1.05] text-white md:text-7xl">
          Find your quiet place
          <span className="italic text-white/80"> above the noise.</span>
        </h1>
        <p className=" shimmer shimmer-color-blue-500/60 mt-5 max-w-4xl text-base text-white/70 md:text-lg">
          A space to slow down, breathe, and see things clearly again.
        </p>
        <div className="mt-8 flex items-center gap-4">
          <button className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/90">
            Start exploring
          </button>
          <button className="text-sm font-medium text-white/80 underline-offset-4 hover:text-white hover:underline">
            Learn more
          </button>
        </div>
      </div>
    </section>
  );
}
