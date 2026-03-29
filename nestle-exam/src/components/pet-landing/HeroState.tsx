export function HeroState() {
  return (
    <div className="relative mt-10 overflow-hidden sm:mt-14 lg:mt-16">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center">
        <p className="m-0 font-serif text-[clamp(3rem,18vw,9.2rem)] font-black uppercase leading-[0.82] tracking-[-0.05em] text-[#ee2b2b] max-[420px]:leading-[0.88]">
          I NEED
        </p>
        <p className="m-0 font-serif text-[clamp(3rem,18vw,9.2rem)] font-black uppercase leading-[0.82] tracking-[-0.05em] text-[#ee2b2b] max-[420px]:leading-[0.88]">
          A NAME
        </p>
      </div>

      <div className="relative z-10 flex justify-center pt-8 sm:pt-10 lg:pt-8">
        <img
          src="/hero-dog.png"
          alt="A puppy sitting in front of the hero heading"
          className="h-auto w-[210px] max-w-[72vw] min-w-0 sm:w-[280px] md:w-[340px] lg:w-[370px]"
          loading="lazy"
        />
      </div>
    </div>
  );
}
