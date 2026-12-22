import { Code2, Lightbulb, Palette, Users } from 'lucide-react';

const highlights = [
	{
		icon: Code2,
		title: 'Clean Code',
		description: 'Building reusable components and maintainable applications.',
	},
	{
		icon: Lightbulb,
		title: 'Problem Solving',
		description: 'Breaking down challenges into practical solutions.',
	},
	{
		icon: Users,
		title: 'Teamwork',
		description: 'Collaborating on projects using Git and Agile workflows.',
	},
	{
		icon: Palette,
		title: 'UI Craftsmanship',
		description: 'Creating responsive and intuitive user interfaces.',
	},
];

const toolbox = [
	{
		title: 'Frontend',
		items: [
			'React.js',
			'TypeScript',
			'JavaScript (ES6+)',
			'HTML5',
			'CSS3',
			'Tailwind CSS',
			'Bootstrap 5',
			'Sass',
		],
	},
	{
		title: 'Backend & APIs',
		items: ['NestJS', 'MongoDB', 'RESTful APIs', 'JWT Authentication', 'bcrypt'],
	},
	{
		title: 'Tools & Design',
		items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Figma', 'Responsive Design'],
	},
];

export const About = () => {
	return (
		<section id="about" className="py-20 md:py-24 relative overflow-hidden">
			<div className="container mx-auto px-6 relative z-10">
				<div className="grid lg:grid-cols-2 gap-16 items-center">
					{/* Left Column */}
					<div className="space-y-8">
						<div className="animate-fade-in">
							<span className="text-accent-text text-sm font-medium tracking-wider uppercase">
								About Me
							</span>
						</div>

						<h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary">
							Building the future,
							<span className="font-serif italic font-normal text-white">
								{' '}
								one component at a time.
							</span>
						</h2>

						<div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
							<p>
								I'm a Software Engineering graduate (Latakia University) who
								builds modern, responsive web applications with React.js and
								TypeScript.
							</p>
							<p>
								I completed a Front-End internship at Tamkeen and the
								Bytes4Future full-stack program by the Aga Khan Foundation,
								where I built end-to-end apps with NestJS and MongoDB.
							</p>
							<p>
								Before tech, I worked as an Arabic proofreader, which shaped my
								eye for detail, clarity, and consistency, and I bring it to
								every interface I build.
							</p>
						</div>

						<div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
							<p className="text-lg font-medium italic text-foreground">
								"My goal is to turn ideas into functional, intuitive, and
								meaningful digital experiences..."
							</p>
						</div>
					</div>

					{/* Right Column - Highlights */}
					<div className="grid sm:grid-cols-2 gap-6">
						{highlights.map((item, idx) => (
							<div
								key={item.title}
								className="group glass p-6 rounded-2xl animate-fade-in"
								style={{ animationDelay: `${(idx + 1) * 100}ms` }}
							>
								<div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 transition-colors group-hover:bg-primary/20">
									<item.icon className="w-6 h-6 text-secondary" />
								</div>
								<h3 className="text-lg font-semibold mb-2">{item.title}</h3>
								<p className="text-sm text-muted-foreground">
									{item.description}
								</p>
							</div>
						))}
					</div>
				</div>

				{/* Toolbox */}
				<div className="mt-16 md:mt-20">
					<h3 className="text-accent-text text-sm font-medium tracking-wider uppercase mb-6 animate-fade-in">
						Toolbox
					</h3>
					<div className="grid md:grid-cols-3 gap-6">
						{toolbox.map((group, idx) => (
							<div
								key={group.title}
								className="glass rounded-2xl p-6 animate-fade-in"
								style={{ animationDelay: `${(idx + 1) * 100}ms` }}
							>
								<h4 className="font-semibold mb-4">{group.title}</h4>
								<ul className="flex flex-wrap gap-2">
									{group.items.map((item) => (
										<li
											key={item}
											className="px-3 py-1 rounded-full bg-muted text-xs text-muted-foreground"
										>
											{item}
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};