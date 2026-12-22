import { useState } from 'react';
import { ExternalLink, FolderCode } from 'lucide-react';
import { GithubLogo } from '@phosphor-icons/react';

// To add a project, copy one object and edit it.
// To show a screenshot, put the image in public/projects/ and add
// image: '/projects/your-image.png'. Without `image`, a placeholder is shown.
const projects = [
	{
		title: 'Sanad',
		subtitle: 'Pharmacy Inventory & Exchange Platform',
		category: 'Full-Stack',
    image: '/projects/sanad.webp',
		description:
			'A platform that helps rural pharmacies track medicine stock and expiry dates, receive alerts, and request medicine exchanges. Built as a team project: I built the React and TypeScript front-end, working with a NestJS and MongoDB back-end developed by the team.',
		tech: [
			'React.js',
			'TypeScript',
			'Tailwind CSS',
			'React Router',
			'Leaflet',
			'NestJS',
			'MongoDB',
			'JWT',
		],
		github: 'https://github.com/Allaith-lio/Sanad_Project',
		demo: 'https://sanad-project-eight.vercel.app/',
	},
	{
		title: 'OmniStore',
		subtitle: 'Multi-Branch E-Commerce Platform',
		category: 'Full-Stack',
    image: '/projects/omniStore.webp',
		description:
			'An online store with branches in Latakia, Damascus, and Tartus, each with its own products, and an admin dashboard to manage products, delivery orders, and users. Built as a team project: I built the Home and Checkout pages, dashboard features, and the cart REST endpoint in NestJS.',
		tech: [
			'React.js',
			'Vite',
			'Tailwind CSS',
			'NestJS',
			'TypeScript',
			'MongoDB',
			'Passport/JWT',
			'class-validator',
			'Jest',
		],
		github: 'https://github.com/Allaith-lio/Store',
	},
	{
		title: 'Borcelle',
		subtitle: 'E-Commerce Web Application',
		category: 'Front-End',
    image: '/projects/borcelle.webp',
		description:
			'An online store with product filtering, cart, wishlist, and authentication, built from reusable React components, with an admin dashboard.',
		tech: ['React.js', 'JavaScript (ES6+)', 'Swiper.js', 'Bootstrap 5', 'HTML5', 'CSS3'],
		github: 'https://github.com/zaid551/Borcelle-Ecommerce',
		demo: 'https://borcelle-ecommerce-nz8r.vercel.app/',
	},
	{
		title: 'Azza Hasson Portfolio',
		subtitle: 'Freelance Client Project',
		category: 'Front-End',
    image: '/projects/azza-hasson.webp',
		description:
			'A responsive portfolio website designed and developed for a client, translating brand requirements into a clear, modern interface.',
		tech: ['HTML5', 'CSS3', 'JavaScript'],
		github: 'https://github.com/zaid551/Azza-Hasson-Portfolio',
		demo: 'https://azza-hasson-portfolio.vercel.app/',
	},
];

const categories = ['All', ...new Set(projects.map((p) => p.category))];

export const Projects = () => {
	const [active, setActive] = useState('All');

	const visible =
		active === 'All' ? projects : projects.filter((p) => p.category === active);

	return (
		<section id="projects" className="py-20 md:py-24 relative overflow-hidden">
			<div className="container mx-auto px-6 relative z-10">
				{/* Header */}
				<div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
					<div className="space-y-6 max-w-2xl">
						<div className="animate-fade-in">
							<span className="text-accent-text text-sm font-medium tracking-wider uppercase">
								Projects
							</span>
						</div>

						<h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary">
							Things I've built,
							<span className="font-serif italic font-normal text-white">
								{' '}
								end to end.
							</span>
						</h2>

						<p className="text-muted-foreground animate-fade-in animation-delay-200">
							A selection of full-stack and front-end projects, from REST APIs
							and authentication to responsive, reusable interfaces.
						</p>
					</div>

					{/* Filters */}
					<div
						className="flex flex-wrap gap-2 animate-fade-in animation-delay-300"
						role="group"
						aria-label="Filter projects"
					>
						{categories.map((category) => (
							<button
								key={category}
								type="button"
								onClick={() => setActive(category)}
								aria-pressed={active === category}
								className={`px-4 py-2 rounded-full text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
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

				{/* Cards */}
				<div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
					{visible.map((project, idx) => (
						<article
							key={project.title}
							className="group glass rounded-2xl overflow-hidden flex flex-col animate-fade-in transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/20"
							style={{ animationDelay: `${(idx + 1) * 100}ms` }}
						>
							{/* Image / placeholder */}
							<div className="relative aspect-video overflow-hidden bg-muted/50">
								{project.image ? (
									<img
										src={project.image}
										alt={`${project.title} screenshot`}
										loading="lazy"
										className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
									/>
								) : (
									<div
										className="w-full h-full flex items-center justify-center bg-linear-to-br from-primary/25 via-surface to-background"
										aria-hidden="true"
									>
										<FolderCode className="w-12 h-12 text-secondary/70" />
									</div>
								)}
								<span className="absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-medium text-accent-text bg-background/90 border border-border backdrop-blur-md shadow-md shadow-black/40">
									{project.category}
								</span>
							</div>

							{/* Body */}
							<div className="p-6 flex flex-col flex-1 gap-4">
								<div>
									<h3 className="text-xl font-semibold">{project.title}</h3>
									<p className="text-sm text-muted-foreground">
										{project.subtitle}
									</p>
								</div>

								<p className="text-sm text-muted-foreground">
									{project.description}
								</p>

								<ul className="flex flex-wrap gap-2" aria-label="Technologies">
									{project.tech.map((item) => (
										<li
											key={item}
											className="px-3 py-1 rounded-full bg-muted text-xs text-muted-foreground"
										>
											{item}
										</li>
									))}
								</ul>

								<div className="mt-auto pt-2 flex items-center gap-5">
									{project.github && (
										<a
											href={project.github}
											target="_blank"
											rel="noopener noreferrer"
											className="inline-flex items-center gap-2 text-sm font-medium hover:text-accent-text transition-colors"
										>
											<GithubLogo className="w-5 h-5" />
											Code
										</a>
									)}
									{project.demo && (
										<a
											href={project.demo}
											target="_blank"
											rel="noopener noreferrer"
											className="inline-flex items-center gap-2 text-sm font-medium hover:text-accent-text transition-colors"
										>
											<ExternalLink className="w-5 h-5" />
											Live Demo
										</a>
									)}
								</div>
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
};