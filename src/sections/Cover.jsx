import { useEffect, useState } from 'react';
import { SigilRings } from '@/components/art/SigilRings';

// Runes scattered around the edges (like the crimson sorceress)
const runes = [
	{ char: 'ᚠ', x: 5, y: 10 },
	{ char: 'ᚢ', x: 95, y: 15 },
	{ char: 'ᚦ', x: 8, y: 85 },
	{ char: 'ᚨ', x: 92, y: 80 },
	{ char: 'ᚪ', x: 15, y: 5 },
	{ char: 'ᚬ', x: 85, y: 95 },
	{ char: 'ᚮ', x: 3, y: 50 },
	{ char: 'ᚰ', x: 97, y: 45 },
	{ char: 'ᚲ', x: 50, y: 3 },
	{ char: 'ᚴ', x: 50, y: 97 },
	{ char: 'ᚶ', x: 12, y: 20 },
	{ char: 'ᚸ', x: 88, y: 75 },
	{ char: 'ᚺ', x: 20, y: 90 },
	{ char: 'ᚼ', x: 80, y: 10 },
	{ char: 'ᚾ', x: 7, y: 70 },
	{ char: 'ᛁ', x: 93, y: 30 },
];

export const Cover = () => {
	const [isVisible, setIsVisible] = useState(true);

	useEffect(() => {
		// Auto-scroll to main content after animation
		const timer = setTimeout(() => {
			setIsVisible(false);
		}, 3000);

		return () => clearTimeout(timer);
	}, []);

	if (!isVisible) return null;

	return (
		<div className="fixed inset-0 z-100 bg-background" onClick={() => setIsVisible(false)}>
			{/* Atmospheric lighting */}
			<div aria-hidden="true" className="pointer-events-none absolute inset-0">
				<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-200 w-200 rounded-full bg-primary/20 blur-[200px]" />
				<div className="absolute -top-40 -right-40 h-150 w-150 rounded-full bg-crimson-glow/15 blur-[180px]" />
				<div className="absolute -bottom-40 -left-40 h-150 w-150 rounded-full bg-secondary/10 blur-[180px]" />
			</div>

			{/* Content */}
			<div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
				{/* SigilRings in background */}
				<div
					aria-hidden="true"
					className="pointer-events-none absolute left-1/2 top-1/2 w-[140%] -translate-x-1/2 -translate-y-1/2 opacity-40"
				>
					<SigilRings className="w-full h-auto" />
				</div>

				{/* Runes scattered around the edges */}
				<div className="absolute inset-0 pointer-events-none">
					{runes.map((rune, i) => (
						<span
							key={i}
							className="absolute text-4xl md:text-5xl lg:text-6xl text-crimson-glow/40 drop-shadow-[0_0_10px_rgba(255,48,79,0.3)] animate-pulse"
							style={{
								left: `${rune.x}%`,
								top: `${rune.y}%`,
								animationDelay: `${i * 150}ms`,
							}}
						>
							{rune.char}
						</span>
					))}
				</div>

				{/* Magazine-style content */}
				<div className="text-center space-y-8 animate-fade-in">
					{/* Top label */}
					<div className="space-y-2">
						<p className="font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] text-accent-text">
							My World
						</p>
						<p className="font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] text-muted-foreground">
							Issue N° 01
						</p>
					</div>

					{/* Main name - side by side and smaller */}
					<h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-foreground tracking-tight">
						<span className="text-foreground">Zaid</span>
						<span className="mx-4 text-foreground">Jamous</span>
					</h1>

					{/* Decorative line */}
					<div className="flex items-center justify-center gap-4">
						<div className="h-px w-16 md:w-24 bg-linear-to-r from-transparent via-primary to-transparent" />
						<div className="w-2 h-2 rounded-full bg-crimson-glow animate-pulse" />
						<div className="h-px w-16 md:w-24 bg-linear-to-r from-transparent via-primary to-transparent" />
					</div>

					{/* Bottom label */}
					<div className="space-y-2">
						<p className="font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] text-accent-text">
							Portfolio
						</p>
						<p className="font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] text-muted-foreground">
							Latakia, Syria
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};
