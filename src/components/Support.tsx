import { Coffee } from "lucide-react";
import { PhotoSwiper } from "@/components/ui/PhotoSwiper";
import { Section } from "@/components/ui/Section";
import { BigHeading } from "@/components/ui/BigHeading";
import { Reveal } from "@/components/motion/Reveal";

const PHOTOS = [
  { src: "/me3.jpeg", alt: "Osayuki talking through a build with his laptop", pos: "62% 38%" },
  { src: "/desk.jpeg", alt: "Two laptops showing a system design diagram", pos: "50% 40%" },
  { src: "/yukipic.jpeg", alt: "Portrait of Osayuki Obazee", pos: "50% 30%" },
] as const;

export function Support() {
  return (
    <Section id="support" tone="deep" ariaLabelledby="support-title">
      <Reveal>
        <BigHeading id="support-title" text="Support My Journey" lines={["Support", "my journey"]} />
      </Reveal>

      <div className="mt-14 grid grid-cols-1 items-center gap-10 sm:mt-20 lg:grid-cols-2 lg:gap-16">
        {/* Photo swiper, same as About: three on ultra-wide screens, two on
            PCs and tablets, one on phones. (me2 is left out: its burned-in
            subtitle would show in these tall frames.) */}
        <PhotoSwiper photos={PHOTOS} label="Building in public" className="min-w-0" />

        <Reveal delay={0.06}>
          <p className="font-display text-[clamp(1.75rem,2.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
            I build in public and share what I learn along the way.
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            If any of it has been useful, a coffee helps fuel the next video, the next write-up and
            the next feature for MexoSports.
          </p>
          <div className="mt-8 flex justify-center sm:block">
          <a
            href="https://www.buymeacoffee.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-on-accent transition-colors duration-200 hover:bg-accent-strong"
          >
            <Coffee className="size-4" />
            Buy me a coffee
          </a>
          </div>

        </Reveal>
      </div>
    </Section>
  );
}
