import { ArrowRight, Download, ChevronDown } from 'lucide-react';
import { FacebookLogo, GithubLogo, LinkedinLogo } from '@phosphor-icons/react';

import { Button } from '@/components/Button';
import { AnimatedBorderButton } from '../components/AnimatedBorderButton';
import { SigilRings } from '@/components/art/SigilRings';
import { WingFan, FloatingFeathers } from '@/components/art/CrowFeathers';
import { HERO_SKILLS } from '@/data/portfolioData';

const socials = [
	{
		icon: GithubLogo,
		href: 'https://github.com/Zaid551',
		label: 'GitHub',
	},
	{
		icon: LinkedinLogo,
		href: 'https://linkedin.com/in/zaid-jamous-530543273',
		label: 'LinkedIn',
	},
	{
		icon: FacebookLogo,
		href: 'https://www.facebook.com/zaid.jamous.22306',
		label: 'Facebook',
	},
];

export const Hero = () => {
	return (
		<section
			id="home"
			className="relative flex min-h-[100svh] items-center lg:py-3 overflow-hidden"
		>
			{/* Background */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 z-0"
			>
				<div className="absolute inset-0 bg-background/85" />

				<div className="absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-crimson-glow/[0.09] blur-[150px]" />

				<div className="absolute -bottom-48 -left-40 h-[500px] w-[500px] rounded-full bg-primary/[0.08] blur-[150px]" />

				<div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:34px_34px] opacity-20" />
			</div>
			{/* Floating feathers */}
			<FloatingFeathers variant="hero" />

			<div className="container relative z-10 mx-auto px-6 pb-14 pt-24 lg:py-20">
				<div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
					{/* LEFT: Introduction */}
					<div className="relative z-20 flex min-w-0 flex-col gap-7">
						{/* Role */}
						<div className="animate-fade-in">
							<div className="inline-flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
								<span className="h-2 w-2 rounded-full bg-accent-text shadow-[0_0_10px_rgba(255,48,79,0.8)]" />
								Junior Software Engineer
								<span className="text-muted-foreground">-</span>
								FRONT-END FOCUSED
							</div>
						</div>

						{/* Name */}
						<div className="animate-fade-in animation-delay-200">
							<h1 className="flex flex-col leading-[0.86]">
								<span className="text-7xl font-bold tracking-[-0.065em] text-foreground sm:text-8xl lg:text-[7.2rem]">
									Zaid
								</span>

								<span className="mt-4 font-display text-7xl font-medium italic tracking-[-0.055em] text-accent-text sm:text-8xl lg:text-[7.2rem]">
									Jamous.
								</span>
							</h1>
						</div>

						{/* Introduction */}
						<div className="max-w-xl space-y-4 animate-fade-in animation-delay-300">
							<p className="text-lg leading-relaxed text-foreground sm:text-xl">
								I build responsive, user-focused interfaces with{' '}
								<span className="font-semibold text-secondary">
									React and TypeScript
								</span>
								, and bring them to life using{' '}
								<span className="font-semibold text-secondary">NestJS.</span>
							</p>

							<p className="max-w-lg font-display text-base italic leading-relaxed text-silver">
								My background in proofreading taught me to notice the details —
								a mindset I bring to every interface I build.
							</p>
						</div>

						{/* Actions */}
						<div className="flex flex-wrap items-center gap-3 animate-fade-in animation-delay-400">
							<Button size="default" href="#projects">
								View Selected Work
								<ArrowRight className="h-5 w-5" />
							</Button>

							<AnimatedBorderButton href="/files/Zaid_Jamous_CV.pdf" download>
								<Download className="h-5 w-5" />
								Download CV
							</AnimatedBorderButton>
						</div>

						{/* Socials */}
						<div className="flex items-center gap-4 animate-fade-in animation-delay-500">
							<span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
								Find me on
							</span>

							<span className="h-px w-7 bg-border" />

							{socials.map(social => (
								<a
									key={social.label}
									href={social.href}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={social.label}
									className="rounded-full border border-white/[0.08] bg-white/[0.025] p-2.5 text-muted-foreground transition-all duration-300 hover:border-accent-text/40 hover:bg-primary/10 hover:text-accent-text"
								>
									<social.icon className="h-[18px] w-[18px]" />
								</a>
							))}
						</div>
					</div>

					{/* RIGHT: Portrait and wings */}
					<div className="relative mx-auto w-full max-w-[500px] lg:-translate-y-6 animate-fade-in animation-delay-300">
						{/* Artwork */}
						<div
							aria-hidden="true"
							className="pointer-events-none absolute inset-0"
						>
							{/* Geometric sigil */}
							<div className="absolute left-1/2 top-[60%] w-[145%] -translate-x-1/2 -translate-y-1/2 opacity-45">
								<SigilRings className="h-auto w-full" />
							</div>

							{/* Left wing */}
							<WingFan
								className="
									absolute
									-bottom-[8%]
									right-[35%]
									z-10
									hidden
									w-[34rem]
									max-w-none
									opacity-100
									sm:block
									lg:w-[39rem]
								"
							/>

							{/* Right wing */}
							<WingFan
								flip
								className="
									absolute
									-bottom-[8%]
									left-[35%]
									z-10
									hidden
									w-[34rem]
									max-w-none
									opacity-100
									sm:block
									lg:w-[39rem]"/>
						</div>

						{/* Crimson glow */}
						<div
							aria-hidden="true"
							className="absolute inset-x-8 bottom-4 top-12 rounded-full bg-primary/20 blur-[90px]"
						/>

						{/* Portrait */}
						<div className="relative z-20 mx-auto w-[72%] max-w-87.5">
							<div className="relative rounded-4xl border border-white/10 bg-white/[0.035] p-2 shadow-[0_20px_100px_rgba(0,0,0,0.45)] backdrop-blur-md lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none">
								<img
									src="/images/hero.webp"
									alt="Zaid Jamous"
									className="aspect-4/5 w-full rounded-3xl object-cover object-top lg:rounded-none lg:mask-[linear-gradient(to_bottom,black_75%,transparent),linear-gradient(to_right,transparent,black_9%,black_91%,transparent)] lg:mask-intersect"
								/>

								<div className="pointer-events-none absolute inset-x-2 bottom-2 h-1/3 rounded-b-[1.5rem] bg-gradient-to-t from-black/50 to-transparent lg:hidden" />

								{/* Availability */}
								<div className="absolute -bottom-5 -right-8 z-30 flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/[0.10] bg-[#151116]/90 px-4 py-3 shadow-xl backdrop-blur-xl lg:-bottom-4 lg:right-auto lg:left-1/2 lg:-translate-x-1/2">
									<span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.6)]" />
									<span className="text-xs font-medium text-foreground">
										Open to opportunities
									</span>
								</div>
							</div>
						</div>
					</div>
				</div>
				{/* Technology ticker */}
				<div className="mt-12 animate-fade-in animation-delay-600">
					<p className="mb-5 text-center text-[10px] font-medium uppercase tracking-[0.25em] text-muted-foreground">
						Technologies I work with
					</p>

					<div className="relative overflow-hidden">
						<div className="flex w-max animate-marquee">
							{[...HERO_SKILLS, ...HERO_SKILLS].map((skill, idx) => (
								<div
									key={`${skill}-${idx}`}
									aria-hidden={idx >= HERO_SKILLS.length}
									className="shrink-0 px-7 py-2"
								>
									<span className="text-base font-semibold tracking-wide text-silver/75 transition-colors duration-300 hover:text-foreground">
										{skill}
									</span>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>

			{/* Scroll indicator */}
			<div className="absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 animate-fade-in animation-delay-800 md:block">
				<a
					href="#about"
					aria-label="Scroll to About section"
					className="group flex flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-accent-text"
				>
					<span className="text-[10px] uppercase tracking-[0.22em]">
						Scroll
					</span>
					<ChevronDown className="h-5 w-5 animate-bounce" />
				</a>
			</div>
		</section>
	);
};
