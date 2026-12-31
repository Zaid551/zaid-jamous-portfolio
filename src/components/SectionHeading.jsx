// Shared heading: small mono kicker ("01 — About") and a title with one accented serif phrase.
export const SectionHeading = ({ index, label, children, className = '' }) => (
	<div className={`space-y-5 ${className}`}>
		<p className="animate-fade-in flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-accent-text">
			<span className="text-muted-foreground">{index}</span>
			<span
				aria-hidden="true"
				className="h-px w-10 bg-linear-to-r from-crimson-glow/60 to-transparent"
			/>
			{label}
		</p>
		<h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-foreground">
			{children}
		</h2>
	</div>
);

// The accented phrase used inside the title
export const Accent = ({ children }) => (
	<span className="font-display italic font-normal text-secondary-foreground">
		{children}
	</span>
);
