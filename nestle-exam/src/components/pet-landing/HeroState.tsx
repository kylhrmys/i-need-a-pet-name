import { motion } from "framer-motion";

export function HeroState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="relative mt-10 overflow-hidden sm:mt-14 lg:mt-16"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.05, ease: "easeOut" }}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center"
      >
        <p className="m-0 font-serif text-[clamp(3rem,18vw,9.2rem)] font-black uppercase leading-[0.82] tracking-[-0.05em] text-[#ee2b2b] max-[420px]:leading-[0.88]">
          I NEED
        </p>
        <p className="m-0 font-serif text-[clamp(3rem,18vw,9.2rem)] font-black uppercase leading-[0.82] tracking-[-0.05em] text-[#ee2b2b] max-[420px]:leading-[0.88]">
          A NAME
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.32, delay: 0.08, ease: "easeOut" }}
        className="relative z-10 flex justify-center pt-8 sm:pt-10 lg:pt-8"
      >
        <motion.img
          src="/hero-dog.png"
          alt="A puppy sitting in front of the hero heading"
          className="h-auto w-[210px] max-w-[72vw] min-w-0 sm:w-[280px] md:w-[340px] lg:w-[370px]"
          loading="lazy"
        />
      </motion.div>
    </motion.div>
  );
}
