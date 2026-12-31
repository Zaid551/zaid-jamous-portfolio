import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { GithubLogo } from '@phosphor-icons/react';
import { SectionHeading, Accent } from '@/components/SectionHeading';
import { PROJECTS } from '@/data/portfolioData';
import { FloatingFeathers } from '@/components/art/CrowFeathers';

const project = PROJECTS.find(p => p.featured) ?? PROJECTS[0];
// كل تبويب: { label, image, caption } — وإذا ما في views بتطلع صورة المشروع
const views = project.views ?? [{ label: 'Storefront', image: project.image }];

const eyebrow = 'font-mono text-[10px] uppercase tracking-[0.2em] text-accent-text';
const link =
	'inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent-text';

export const FeaturedProject = () => {
	const [index, setIndex] = useState(0);
	const view = views[index];

	return (
		<section id="projects" className="relative z-10 overflow-hidden py-20 md:py-24">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -right-52 top-1/4 h-[520px] w-[520px] rounded-full bg-primary/[0.12] blur-[150px]"
			/>
      <FloatingFeathers />
			<div className="container relative z-10 mx-auto px-6">
				<SectionHeading index="03" label="Selected Work">
					{project.title}
					<Accent>.</Accent>
				</SectionHeading>
				<p className="mt-4 font-display text-2xl italic text-muted-foreground">
					{project.subtitle}
				</p>

				<div className="mt-12 grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
					<div className="space-y-7">
						<dl className="grid grid-cols-2 gap-4 border-y border-border py-4">
							<div>
								<dt className={eyebrow}>Role</dt>
								<dd className="mt-1 text-sm">{project.role}</dd>
							</div>
							<div>
								<dt className={eyebrow}>Type</dt>
								<dd className="mt-1 text-sm">{project.type}</dd>
							</div>
						</dl>

						<p className="leading-7 text-muted-foreground">{project.description}</p>

						<ul className="space-y-3">
							{project.highlights.map(point => (
								<li key={point} className="flex gap-3 text-sm text-muted-foreground">
									<span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent-text" />
									{point}
								</li>
							))}
						</ul>

						<ul className="flex flex-wrap gap-2" aria-label="Technologies">
							{project.tech.map(item => (
								<li key={item} className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
									{item}
								</li>
							))}
						</ul>

						<div className="flex flex-wrap gap-6">
							{project.demo && (
								<a href={project.demo} target="_blank" rel="noopener noreferrer" className={link}>
									<ExternalLink className="h-5 w-5" />
									Live Demo
								</a>
							)}
							{project.github && (
								<a href={project.github} target="_blank" rel="noopener noreferrer" className={link}>
									<GithubLogo className="h-5 w-5" />
									Code
								</a>
							)}
						</div>
					</div>

					<div>
						{views.length > 1 && (
							<div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Project views">
								{views.map((item, i) => (
									<button
										key={item.label}
										type="button"
										onClick={() => setIndex(i)}
										aria-pressed={i === index}
										className={`rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
											i === index
												? 'bg-primary text-primary-foreground'
												: 'glass text-muted-foreground hover:text-foreground'
										}`}
									>
										{String(i + 1).padStart(2, '0')} {item.label}
									</button>
								))}
							</div>
						)}

						{/* نافذة المتصفح */}
						<figure className="glass overflow-hidden rounded-2xl border border-crimson-glow/25 shadow-2xl shadow-primary/20">
							<div className="flex items-center gap-2 border-b border-border px-4 py-3">
								<span className="h-2.5 w-2.5 rounded-full bg-accent-text" />
								<span className="h-2.5 w-2.5 rounded-full bg-white/20" />
								<span className="h-2.5 w-2.5 rounded-full bg-white/20" />
								<span className="ml-3 truncate rounded-md bg-background/70 px-3 py-1 font-mono text-[11px] text-muted-foreground">
									{project.demo?.replace(/^https?:\/\/|\/$/g, '')}
								</span>
							</div>

							{project.video ? (
								<video src={project.video} poster={project.image} controls muted playsInline preload="none" className="aspect-video w-full" />
							) : (
								<img
									key={view.image}
									src={view.image}
									alt={`${project.title} ${view.label}`}
									loading="lazy"
									className="aspect-video w-full animate-fade-in object-cover object-top"
								/>
							)}

							{view.caption && !project.video && (
								<figcaption className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
									{view.caption}
								</figcaption>
							)}
						</figure>
					</div>
				</div>
			</div>
		</section>
	);
};