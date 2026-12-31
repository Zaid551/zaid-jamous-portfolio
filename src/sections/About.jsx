import { ArrowRight } from "lucide-react";
import { SectionHeading, Accent } from "@/components/SectionHeading";
import { SigilRings } from "@/components/art/SigilRings";
import { FloatingFeathers } from "@/components/art/CrowFeathers";

export const About = () => {
  return (
    <section id="about" className="relative isolate overflow-hidden py-24 md:py-28">
      {/* Background atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-52 top-1/3 h-[480px] w-[480px] rounded-full bg-primary/[0.10] blur-[150px]" />
        <div className="absolute -right-48 bottom-0 h-[420px] w-[420px] rounded-full bg-crimson-glow/[0.08] blur-[140px]" />
      </div>

      <FloatingFeathers variant="about" />

      <div className="container relative z-10 mx-auto max-w-6xl px-6">
        <SectionHeading index="01" label="About">
          The details matter, <Accent>one component at a time.</Accent>
        </SectionHeading>

        <div className="mt-14 grid items-start gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Portrait */}
          <div className="relative mx-auto w-[88%] max-w-[360px] animate-fade-in lg:sticky lg:top-28 lg:w-full">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 w-[135%] -translate-x-1/2 -translate-y-1/2 opacity-40"
            >
              <SigilRings className="h-auto w-full" />
            </div>

            <div className="relative rounded-[1.7rem] border border-white/[0.10] bg-white/[0.035] p-2 shadow-[0_20px_70px_rgba(0,0,0,0.35)] backdrop-blur-sm">
              <img
                src="/images/profile-image.webp"
                alt="Zaid Jamous"
                loading="lazy"
                className="aspect-[4/5] w-full rounded-[1.25rem] object-cover object-center"
              />
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-10 animate-fade-in animation-delay-200">
            <p className="border-l-2 border-primary/70 pl-5 font-display text-xl italic leading-relaxed text-foreground md:text-2xl">
              “My goal is to turn ideas into functional, intuitive, and meaningful
              digital experiences.”
            </p>

            <div className="max-w-2xl space-y-4 text-[15px] leading-7 text-muted-foreground md:text-base">
              <p>
                I’m a Software Engineering graduate who builds responsive web
                apps with <span className="text-foreground">React and TypeScript</span>,
                and works on the back end with{" "}
                <span className="text-foreground">NestJS and MongoDB</span>.
              </p>
              <p>
                Before software, I was an Arabic proofreader. It taught me to
                catch what others miss and to keep things clear and consistent,
                which is how I approach every interface.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.09] pt-6">
              <p className="text-sm text-muted-foreground">
                Open to junior Front-End and Full-Stack roles.
              </p>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent-text hover:underline"
              >
                See my projects
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};