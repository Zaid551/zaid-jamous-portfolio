import { useEffect, useRef, useState } from 'react';
import { ExternalLink, ArrowRight, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GithubLogo } from '@phosphor-icons/react';
import { Accent } from '@/components/SectionHeading';
import { SigilRings } from '@/components/art/SigilRings';
import { Feather } from '@/components/art/CrowFeathers';
import { spotlightMove } from '@/utils/spotlight';
import { PROJECTS } from '@/data/portfolioData';

// حط featured: true على المشروع المميز، وإلا بياخد الأول
export const featured = PROJECTS.find(p => p.featured) ?? PROJECTS[0];

const categories = ['All', ...new Set(PROJECTS.filter(p => p !== featured).map(p => p.category))];
const eyebrow = 'font-mono text-[10px] uppercase tracking-[0.2em] text-accent-text';

export const Cover = ({ project, className = '' }) =>
	project.image ? (
		<img
			src={project.image}
			alt={`${project.title} screenshot`}
			loading="lazy"
			className={`h-full w-full object-cover ${className}`}
		/>
	) : (
		<div
			aria-hidden="true"
			className="flex h-full w-full items-center justify-center bg-linear-to-br from-primary/25 via-surface to-background"
		>
			<SigilRings animated={false} className="h-auto w-[55%] opacity-80" />
		</div>
	);

export const Tech = ({ items }) => (
	<ul className="flex flex-wrap gap-2" aria-label="Technologies">
		{items.map(item => (
			<li key={item} className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
				{item}
			</li>
		))}
	</ul>
);

export const Links = ({ project }) => (
	<>
		{[
			[project.github, GithubLogo, 'Code'],
			[project.demo, ExternalLink, 'Live Demo'],
		].map(
			([href, Icon, label]) =>
				href && (
					<a
						key={label}
						href={href}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent-text"
					>
						<Icon className="h-5 w-5" />
						{label}
					</a>
				)
		)}
	</>
);

const CaseButton = ({ onClick }) => (
	<button
		type="button"
		onClick={onClick}
		className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
	>
		Case study
		<ArrowRight className="h-4 w-4" />
	</button>
);

// "craveDash-cart.webp" => "Cart"
const labelFromPath = (src, title) => {
	const name = src.split('/').pop().replace(/\.\w+$/, '');
	const words = name.replace(new RegExp(`^(${title}|store)[-_ ]*`, 'i'), '').replace(/[-_]+/g, ' ').trim();
	return words ? words.replace(/\b\w/g, c => c.toUpperCase()) : 'Home';
};

const Gallery = ({ project }) => {
	// كل لقطة: { src, label }
	const shots = [
		project.image && { src: project.image, label: project.coverLabel ?? 'Home' },
		...(project.screenshots ?? []).map(shot =>
			typeof shot === 'string' ? { src: shot, label: labelFromPath(shot, project.title) } : shot
		),
	].filter(Boolean);

	const [index, setIndex] = useState(0);
	const touchX = useRef(null);
	const thumbs = useRef([]);

	if (!shots.length) return null;

	const go = next => {
		const i = (next + shots.length) % shots.length;
		setIndex(i);
		thumbs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
	};
	const shot = shots[index];
	const many = shots.length > 1;
	const arrow =
		'absolute top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-background/80 p-2 backdrop-blur-md transition-colors hover:text-accent-text focus:outline-none focus-visible:ring-2 focus-visible:ring-primary';

	return (
		<div
			className="min-w-0 space-y-4"
			onKeyDown={e => {
				if (e.key === 'ArrowRight') go(index + 1);
				if (e.key === 'ArrowLeft') go(index - 1);
			}}
		>
			<figure className="overflow-hidden rounded-2xl border border-crimson-glow/30 bg-black/40 shadow-xl shadow-primary/20">
				<div
					className="relative"
					onTouchStart={e => (touchX.current = e.touches[0].clientX)}
					onTouchEnd={e => {
						const dx = e.changedTouches[0].clientX - touchX.current;
						if (many && Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
					}}
				>
					<img
						key={shot.src}
						src={shot.src}
						alt={`${project.title} - ${shot.label}`}
						className="aspect-video w-full animate-fade-in object-contain"
					/>
					{many && (
						<>
							<button type="button" onClick={() => go(index - 1)} aria-label="Previous screen" className={`${arrow} left-2`}>
								<ChevronLeft className="h-4 w-4" />
							</button>
							<button type="button" onClick={() => go(index + 1)} aria-label="Next screen" className={`${arrow} right-2`}>
								<ChevronRight className="h-4 w-4" />
							</button>
						</>
					)}
				</div>
				<figcaption className="flex items-center justify-between gap-3 border-t border-border px-4 py-3">
					<span className="font-display italic text-foreground">{shot.label}</span>
					<span className="font-mono text-[11px] tracking-[0.2em] text-accent-text">
						{String(index + 1).padStart(2, '0')} / {String(shots.length).padStart(2, '0')}
					</span>
				</figcaption>
			</figure>

			{many && (
				<ul className="flex snap-x gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-3 lg:overflow-visible">
					{shots.map((item, i) => (
						<li key={item.src} className="w-32 shrink-0 snap-center lg:w-auto">
							<button
								type="button"
								ref={el => {
									thumbs.current[i] = el;
								}}
								onClick={() => go(i)}
								aria-pressed={i === index}
								className="group/thumb w-full rounded-xl p-0.5 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
							>
								<img
									src={item.src}
									alt=""
									loading="lazy"
									className={`aspect-video w-full rounded-lg border object-cover object-top transition-all duration-300 ${
										i === index
											? 'border-accent-text shadow-[0_0_14px_rgba(255,48,79,0.35)]'
											: 'border-border opacity-55 group-hover/thumb:opacity-100'
									}`}
								/>
								<span
									className={`mt-2 block truncate font-mono text-[10px] uppercase tracking-[0.16em] ${
										i === index ? 'text-accent-text' : 'text-muted-foreground'
									}`}
								>
									{item.label}
								</span>
							</button>
						</li>
					))}
				</ul>
			)}
		</div>
	);
};

const CaseStudy = ({ project, onClose }) => {
	const ref = useRef(null);

	useEffect(() => {
		ref.current.showModal(); // Esc وحصر التركيز جاهزين من المتصفح
		document.body.style.overflow = 'hidden';
		return () => {
			document.body.style.overflow = '';
		};
	}, []);

	return (
		<dialog
			ref={ref}
			onClose={onClose}
			onClick={e => e.target === e.currentTarget && ref.current.close()}
			aria-labelledby="case-title"
			className="m-auto h-[100svh] max-h-none w-screen max-w-none overflow-y-auto border sm:h-auto sm:max-h-[90svh] sm:w-[min(72rem,94vw)] sm:rounded-2xl border-crimson-glow/30 bg-background p-0 text-foreground shadow-2xl shadow-primary/20 backdrop:bg-black/80 backdrop:backdrop-blur-sm"
		>
			<div className="relative p-4 sm:p-6 md:p-10">
				<button
					type="button"
					onClick={() => ref.current.close()}
					aria-label="Close"
					className="sticky top-4 z-20 float-right rounded-full border border-border bg-background/90 p-2 backdrop-blur-md transition-colors hover:text-accent-text"
				>
					<X className="h-4 w-4" />
				</button>

				<div className="clear-both grid items-start gap-8 pt-2 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-10">
					<header className="lg:col-start-1 lg:row-start-1">
							<div className="flex items-center gap-3">
								<Feather className="h-12 w-auto rotate-45" />
								<p className={eyebrow}>{project.category}</p>
							</div>
							<h3 id="case-title" className="mt-3 font-display text-4xl font-semibold">
								{project.title}
							</h3>
							<p className="font-display italic text-accent-text">{project.subtitle}</p>
							
							<p className="mt-4 text-muted-foreground">{project.description}</p>
						</header>

					<div className="min-w-0 lg:sticky lg:top-6 lg:col-start-2 lg:row-span-2 lg:row-start-1">
						<Gallery project={project} />
					</div>

					<div className="space-y-8 lg:col-start-1 lg:row-start-2">

						{/* أي حقل فاضي ما بينعرض */}
						<dl className="grid gap-5 border-y border-border py-5 sm:grid-cols-2">
							{[
								['Timeline', project.timeline],
								['Role', project.role],
								['Team', project.team],
								['Stack', project.stack],
							].map(
								([label, value]) =>
									value && (
										<div key={label}>
											<dt className={eyebrow}>{label}</dt>
											<dd className="mt-1 text-sm">{value}</dd>
										</div>
									)
							)}
						</dl>

						<div>
							<p className={`${eyebrow} mb-4`}>What I built</p>
							<ul className="space-y-3">
								{project.highlights.map((point, i) => (
									<li key={point} className="glass flex gap-3 rounded-xl p-4 text-sm text-muted-foreground">
										<span className="font-mono text-[11px] text-accent-text">
											{String(i + 1).padStart(2, '0')}
										</span>
										{point}
									</li>
								))}
							</ul>
						</div>

						<Tech items={project.tech} />
						<div className="flex gap-6">
							<Links project={project} />
						</div>
					</div>


				</div>
			</div>
		</dialog>
	);
};

export const Projects = () => {
	const [active, setActive] = useState('All');
	const [selected, setSelected] = useState(null);

	const matches = p => active === 'All' || p.category === active;
	const others = PROJECTS.filter(p => p !== featured && matches(p));

	return (
		<section id="more-projects" className="relative overflow-hidden py-20 md:py-24">
			<div className="container relative z-10 mx-auto px-6">
				<div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
					<div>
						<p className={eyebrow}>Beyond {featured.title}</p>
						<h2 className="mt-3 font-display text-4xl font-semibold md:text-6xl">
							More under <Accent>my wings.</Accent>
						</h2>
					</div>

					<div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
						{categories.map(category => (
							<button
								key={category}
								type="button"
								onClick={() => setActive(category)}
								aria-pressed={active === category}
								className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
									active === category
										? 'bg-primary text-primary-foreground'
										: 'glass text-muted-foreground hover:text-foreground'
								}`}
							>
								{category}
							</button>
						))}
					</div>
				</div>

				<div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
					{others.map(project => (
						<article
							key={project.title}
							onPointerMove={spotlightMove}
							className="group spotlight glass flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-crimson-glow/40 hover:shadow-lg hover:shadow-primary/20"
						>
							<div className="aspect-video overflow-hidden bg-muted/50">
								<Cover project={project} className="transition-transform duration-500 group-hover:scale-105" />
							</div>
							<div className="flex flex-1 flex-col items-start gap-4 p-6">
								<div>
									<p className={eyebrow}>{project.category}</p>
									<h3 className="mt-1 font-display text-2xl font-semibold">{project.title}</h3>
								</div>
								<p className="line-clamp-3 text-sm text-muted-foreground">{project.description}</p>
								<Tech items={project.tech} />
								<div className="mt-auto pt-2">
									<CaseButton onClick={() => setSelected(project)} />
								</div>
							</div>
						</article>
					))}
				</div>
			</div>

			{selected && <CaseStudy project={selected} onClose={() => setSelected(null)} />}
		</section>
	);
};