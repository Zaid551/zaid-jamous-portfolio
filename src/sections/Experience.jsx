import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { SectionHeading, Accent } from '@/components/SectionHeading';
import { EXPERIENCES } from '@/data/portfolioData';
import { FloatingFeathers } from '@/components/art/CrowFeathers';

export const Experience = () => {
	return (
		<section
			id="experience"
			className="py-20 md:py-24 relative z-10 overflow-hidden"
		>
			<FloatingFeathers  />
			<div className="container mx-auto px-6 relative z-10">
				<div className="grid lg:grid-cols-5 gap-16">
					{/* Left Column - Intro & Education */}
					<div className="lg:col-span-2 space-y-8 lg:sticky lg:top-32 self-start">
						<SectionHeading index="04" label="Experience">
							Where I've learned, <Accent>and built.</Accent>
						</SectionHeading>

						<p className="text-muted-foreground animate-fade-in animation-delay-200">
							From proofreading Arabic literature to building full-stack
							applications, this is the path that shaped how I work: with an eye
							for detail and a focus on quality.
						</p>

						{/* Education */}
						<div className="glass rounded-2xl p-6 glow-border space-y-5 animate-fade-in animation-delay-300">
							<div className="flex items-start gap-4">
								<div className="w-12 h-12 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center">
									<GraduationCap className="w-6 h-6 text-secondary" />
								</div>
								<div>
									<p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-text">
										Education
									</p>
									<h3 className="mt-1 font-semibold">
										B.Sc. in Software Engineering &amp; Information Systems
									</h3>
									<p className="text-sm text-muted-foreground">
										Latakia University, Latakia, Syria
									</p>
									<p className="text-sm text-muted-foreground">
										Oct 2018 – Aug 2024
									</p>
								</div>
							</div>

							<div className="pt-5 border-t border-border text-sm text-muted-foreground">
								<span className="text-foreground font-medium">Languages: </span>
								Arabic (Native) • English (Upper-Intermediate, B2)
							</div>
						</div>
					</div>

					{/* Right Column - Timeline */}
					<ol className="lg:col-span-3 relative space-y-8 pl-8 ml-3 before:absolute before:left-0 before:top-2 before:bottom-2 before:w-px before:bg-linear-to-b before:from-crimson-glow/60 before:via-border before:to-transparent">
						{EXPERIENCES.map((item, idx) => (
							<li
								key={item.role}
								className="relative animate-fade-in"
								style={{ animationDelay: `${(idx + 1) * 100}ms` }}
							>
								{/* Timeline node */}
								<span
									aria-hidden="true"
									className={`absolute -left-10 top-7 w-4 h-4 rounded-full ring-4 ring-background ${
										idx === 0
											? 'bg-crimson-glow shadow-[0_0_14px] shadow-crimson-glow'
											: 'bg-primary'
									}`}
								/>

								<div className="glass spotlight rounded-2xl p-6 transition-colors duration-300 hover:border-crimson-glow/40">
									<div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4">
										<span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-accent-text">
											<Calendar className="w-3.5 h-3.5" />
											{item.period}
										</span>
										<span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
											<MapPin className="w-3.5 h-3.5" />
											{item.location}
										</span>
									</div>

									<h3 className="font-display text-2xl font-semibold">
										{item.role}
									</h3>
									<p className="text-accent-text font-medium mb-4">
										{item.company}
									</p>

									<ul className="space-y-2">
										{item.points.map(point => (
											<li
												key={point}
												className="flex gap-3 text-sm text-muted-foreground"
											>
												<span
													aria-hidden="true"
													className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-secondary"
												/>
												{point}
											</li>
										))}
									</ul>
								</div>
							</li>
						))}
					</ol>
				</div>
			</div>
		</section>
	);
};
