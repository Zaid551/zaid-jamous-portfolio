import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading, Accent } from '@/components/SectionHeading';
import { spotlightMove } from '@/utils/spotlight';
import { SKILL_GROUPS } from '@/data/portfolioData';
import { FloatingFeathers } from '@/components/art/CrowFeathers';

export const Skills = () => {
	const [active, setActive] = useState(0);
	const tabRefs = useRef([]);
	const group = SKILL_GROUPS[active];

	// Arrow keys move between the tabs (standard tabs keyboard behaviour)
	const onKeyDown = e => {
		let next = null;
		if (e.key === 'ArrowDown' || e.key === 'ArrowRight')
			next = (active + 1) % SKILL_GROUPS.length;
		if (e.key === 'ArrowUp' || e.key === 'ArrowLeft')
			next = (active - 1 + SKILL_GROUPS.length) % SKILL_GROUPS.length;
		if (e.key === 'Home') next = 0;
		if (e.key === 'End') next = SKILL_GROUPS.length - 1;
		if (next === null) return;
		e.preventDefault();
		setActive(next);
		tabRefs.current[next]?.focus();
	};

	return (
		<section id="skills" className="py-20 md:py-24 relative z-10 overflow-hidden">
			<FloatingFeathers variant='about'/>
			<div className="container mx-auto px-6 relative z-10">
				<div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
					{/* Left: heading and the list of areas */}
					<div className="lg:col-span-5 space-y-8">
						<SectionHeading index="02" label="Skills">
							The toolbox, <Accent>in practice.</Accent>
						</SectionHeading>

						<p className="text-muted-foreground animate-fade-in animation-delay-200">
							Three areas I work in, from the interface people touch to the API
							behind it. Pick one to see how I've used it.
						</p>

						<div
							role="tablist"
							aria-orientation="vertical"
							aria-label="Skill areas"
							onKeyDown={onKeyDown}
							className="space-y-3 animate-fade-in animation-delay-300"
						>
							{SKILL_GROUPS.map((g, i) => {
								const selected = active === i;
								return (
									<button
										key={g.id}
										ref={el => (tabRefs.current[i] = el)}
										type="button"
										role="tab"
										id={`skill-tab-${g.id}`}
										aria-selected={selected}
										aria-controls="skill-panel"
										tabIndex={selected ? 0 : -1}
										onClick={() => setActive(i)}
										className={`group flex w-full items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
											selected
												? 'border-crimson-glow/40 bg-surface'
												: 'border-transparent hover:bg-surface/60'
										}`}
									>
										<span className="font-mono text-xs text-muted-foreground">
											{String(i + 1).padStart(2, '0')}
										</span>
										<span
											className={`text-xl font-semibold transition-colors ${
												selected ? 'text-foreground' : 'text-foreground/70'
											}`}
										>
											{g.title}
										</span>
										<span className="ml-auto hidden font-display text-sm italic text-muted-foreground sm:inline">
											{g.tagline}
										</span>
										<span
											aria-hidden="true"
											className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
												selected
													? 'border-crimson-glow/60 bg-primary text-primary-foreground rotate-45'
													: 'border-border text-muted-foreground'
											}`}
										>
											<ArrowUpRight className="h-4 w-4" />
										</span>
									</button>
								);
							})}
						</div>
					</div>

					{/* Right: details of the selected area */}
					<div
						key={group.id}
						role="tabpanel"
						id="skill-panel"
						aria-labelledby={`skill-tab-${group.id}`}
						onPointerMove={spotlightMove}
						className="lg:col-span-7 glass spotlight relative overflow-hidden rounded-3xl p-8 md:p-10 animate-fade-in animation-delay-200"
					>
						<span
							aria-hidden="true"
							className="pointer-events-none absolute right-6 -top-2 select-none font-display text-9xl italic text-foreground/[0.04]"
						>
							{String(active + 1).padStart(2, '0')}
						</span>

						<p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent-text">
							{group.title}
						</p>
						<h3 className="mt-3 font-display text-3xl italic text-secondary-foreground md:text-4xl">
							{group.tagline}
						</h3>
						<p className="mt-4 max-w-xl text-muted-foreground">{group.blurb}</p>

						<ul
							className="mt-6 flex flex-wrap gap-2"
							aria-label={`${group.title} skills`}
						>
							{group.items.map(item => (
								<li
									key={item}
									className="rounded-full border border-border bg-muted/60 px-3 py-1.5 text-sm text-foreground/90"
								>
									{item}
								</li>
							))}
						</ul>

						<div className="mt-8 border-t border-border pt-6">
							<p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
								In practice
							</p>
							<p className="mt-2 text-sm text-foreground/90">
								{group.practice}
							</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};
