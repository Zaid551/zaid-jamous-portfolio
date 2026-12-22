import { ArrowRight, Download, ChevronDown } from 'lucide-react';
import { FacebookLogo, GithubLogo, LinkedinLogo } from '@phosphor-icons/react';
import { Button } from '@/components/Button';
import { AnimatedBorderButton } from '../components/AnimatedBorderButton';
import GlowingAshBackground from '../components/GlowingAshBackground';

const skills = [
	'React',
	'TypeScript',
	'JavaScript',
	'Tailwind CSS',
	'Bootstrap',
	'HTML5',
	'CSS3',
	'Sass',
	'NestJS',
	'MongoDB',
	'REST APIs',
	'JWT',
	'Git',
	'GitHub',
	'Postman',
	'Figma',
	'Vercel',
];

const socials = [
	{ icon: GithubLogo, href: 'https://github.com/Zaid551', label: 'GitHub' },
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
		<section className="relative min-h-screen flex items-center overflow-hidden">
			{/* Background */}
			<div className="absolute inset-0 z-0">
				<img
					src="/public/images/hero-bg.jpg"
					alt=""
					aria-hidden="true"
					className="w-full h-full object-cover opacity-15 blur-[1px]"
				/>
				<div className="absolute inset-0 bg-background/80" />
			</div>

			{/* Flaking ash */}
			<GlowingAshBackground />

			{/* Content */}
			<div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
				<div className="grid lg:grid-cols-2 gap-12 items-center">
					{/* Left Column - Text Content */}
					<div className="space-y-8">
						<div className="animate-fade-in">
							<span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-accent-text">
								<span className="w-2 h-2 bg-accent-text rounded-full animate-pulse" />
								Junior Full-Stack Developer • Front-End Focused
							</span>
						</div>

						{/* Headline */}
						<div className="space-y-4">
							<h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-200">
								Crafting{' '}
								<span className="text-secondary glow-text">Digital</span>
								<br />
								Experiences with
								<br />
								<span className="font-serif italic font-normal text-white">
									Precision.
								</span>
							</h1>
							<p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
								Hi, I'm Zaid Jamous — a Junior Full-Stack Developer and Software
								Engineering graduate, focused on React.js and TypeScript with
								hands-on NestJS and MongoDB experience.
							</p>
						</div>

						{/* CTAs */}
						<div className="flex gap-4 flex-wrap animate-fade-in animation-delay-300">
							<Button size="lg" href="#contact">
								Contact me <ArrowRight className="w-5 h-5" />
							</Button>
							<AnimatedBorderButton href="/files/Zaid_Jamous_CV.pdf" download>
									<Download className="w-5 h-5" />
									Download CV
								</AnimatedBorderButton>
						</div>

						{/* Social Links */}
						<div className="flex items-center gap-4 animate-fade-in animation-delay-400">
							<span className="text-sm text-muted-foreground">Follow me: </span>
							{socials.map((social) => (
								<a
									key={social.label}
									href={social.href}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={social.label}
									className="p-2 rounded-full glass hover:text-accent-text hover:bg-primary/10 transition-all duration-300"
								>
									<social.icon className="w-5 h-5" />
								</a>
							))}
						</div>
					</div>

					{/* Right Column - Profile Image */}
					<div className="relative animate-fade-in animation-delay-300">
						<div className="relative max-w-md mx-auto">
							<div className="absolute -inset-4 rounded-full bg-primary/20 blur-3xl" />
							<div className="relative glass rounded-3xl p-2 glow-border">
								<img
									src="/images/profile-image1.webp"
									alt="Zaid Jamous"
									className="w-full aspect-4/5 object-cover rounded-2xl"
								/>

								{/* Floating Badge */}
								<div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
									<div className="flex items-center gap-3">
										<div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
										<span className="text-sm font-medium">
											Available for work
										</span>
									</div>
								</div>

								{/* Stats Badge */}
								<div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">
									<div className="text-2xl font-bold text-secondary">
										Hands-on
									</div>
									<div className="text-sm text-muted-foreground">
										Project Experience
									</div>
								</div>
							</div>
							<div className="absolute bottom-0 left-0 right-0 h-1/3 rounded-b-2xl bg-linear-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />
						</div>
					</div>
				</div>

				{/* Skills Section */}
				<div className="mt-20 animate-fade-in animation-delay-600">
					<p className="text-sm text-muted-foreground text-center mb-6">
						Technologies I work with
					</p>
					<div className="relative overflow-hidden">
						<div className="flex animate-marquee">
							{[...skills, ...skills].map((skill, idx) => (
								<div
									key={idx}
									aria-hidden={idx >= skills.length}
									className="shrink-0 px-8 py-4"
								>
									<span className="text-xl text-muted-foreground/50 hover:text-muted-foreground font-semibold transition-colors">
										{skill}
									</span>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>

			{/* Scroll indicator */}
			<div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-800">
				<a
					href="#about"
					className="flex flex-col items-center gap-2 text-muted-foreground hover:text-accent-text transition-colors group"
				>
					<span className="text-xs uppercase tracking-wider">Scroll</span>
					<ChevronDown className="w-6 h-6 animate-bounce" />
				</a>
			</div>
		</section>
	);
};