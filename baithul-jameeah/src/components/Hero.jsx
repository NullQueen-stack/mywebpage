import { Link } from 'react-router-dom'

const HERO_VIDEOS = ['/videos/hero1.mp4', '/videos/hero2.mp4', '/videos/hero3.mp4']

const Hero = () => {
  return (
    <section className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-navy-950">
      {/* Video background — swap sources with real footage; falls back to poster image */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80"
      >
        <source src={HERO_VIDEOS[0]} type="video/mp4" />
        <source src={HERO_VIDEOS[1]} type="video/mp4" />
        <source src={HERO_VIDEOS[2]} type="video/mp4" />
      </video>

      {/* Overlay gradient for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/85 via-navy-950/70 to-navy-950/90" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(27,111,184,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(27,111,184,0.12)_1px,transparent_1px)] bg-[size:44px_44px] opacity-40" />

      <div className="relative z-10 flex h-full items-center">
        <div className="container-page">
          <div className="max-w-2xl animate-fade-up">
            <span className="eyebrow text-signal-400 mb-5 block">
              Engineering &middot; Electrical &middot; IT &middot; Generators
            </span>
            <h1 className="font-display font-extrabold text-white text-4xl sm:text-5xl lg:text-6xl leading-[1.08] mb-6">
              Building Reliable
              <span className="text-signal-500"> Infrastructure</span> for
              Tomorrow
            </h1>
            <p className="text-steel-200 text-base sm:text-lg leading-relaxed mb-9 max-w-xl">
              Baithul Jameeah delivers end-to-end engineering, electrical, IT,
              and generator maintenance services — trusted by commercial,
              industrial, and residential clients across the region.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/services" className="btn-primary">
                Explore Our Services
              </Link>
              <Link to="/contact" className="btn-outline">
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Angled base to separate hero from next section */}
      <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-20 bg-white [clip-path:polygon(0_100%,100%_40%,100%_100%)]" />

      {/* Scroll cue */}
      <div className="absolute bottom-24 sm:bottom-28 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-steel-300">
        <span className="text-[11px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="h-8 w-px bg-steel-300/60 animate-pulse" />
      </div>
    </section>
  )
}

export default Hero
