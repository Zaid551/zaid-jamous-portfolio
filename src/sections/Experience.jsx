import { Calendar, GraduationCap, MapPin } from 'lucide-react';

// Newest first. To add an entry, copy one object and edit.
const experiences = [
  {
    role: 'Full-Stack Developer Trainee',
    company: 'Bytes4Future, Aga Khan Foundation',
    location: 'Latakia, Syria',
    period: 'Aug 2026 – Dec 2026',
    points: [
      'Selected for the competitive Bytes4Future scholarship by Aga Khan Foundation.',
      'Built end-to-end web applications with React.js, TypeScript, Tailwind CSS, and NestJS.',
      'Collaborated in team-based projects using Git and Agile workflows.',
    ],
  },
  {
    role: 'Front-End Developer Intern',
    company: 'Tamkeen – Empowering the Syrian Programmer',
    location: 'Remote',
    period: 'Nov 2025 – May 2026',
    points: [
      'Built responsive React.js applications and reusable UI components.',
      'Integrated RESTful APIs and handled data and error states.',
      'Implemented UI designs with Bootstrap 5 across devices.',
      'Used Git/GitHub and Agile workflows within a collaborative team.',
    ],
  },
  {
    role: 'Freelance Arabic Proofreader',
    company: 'Jadal Literary Platform',
    location: 'Remote',
    period: 'Sep 2021 – Jan 2025',
    points: [
      'Edited Arabic literary and translated manuscripts, improving linguistic accuracy, clarity, and consistency.',
      'Collaborated with translators and editorial teams to maintain publication quality and meet deadlines.',
    ],
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-20 md:py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-5 gap-16">

          {/* Left Column - Intro & Education */}
          <div className="lg:col-span-2 space-y-8 lg:sticky lg:top-32 self-start">
            <div className="animate-fade-in">
              <span className="text-accent-text text-sm font-medium tracking-wider uppercase">
                Experience
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary">
              Where I've learned,
              <span className="font-serif italic font-normal text-white">
                {' '}
                and built.
              </span>
            </h2>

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
                  <p className="text-sm text-accent-text font-medium">
                    Education
                  </p>

                  <h3 className="font-semibold">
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
                <span className="text-foreground font-medium">
                  Languages:{' '}
                </span>
                Arabic (Native) • English (Upper-Intermediate, B2)
              </div>
            </div>
          </div>

          {/* Right Column - Timeline */}
          <ol className="lg:col-span-3 relative space-y-8 border-l border-border pl-8 ml-3">
            {experiences.map((item, idx) => (
              <li
                key={item.role}
                className="relative animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                {/* Timeline dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-10 top-7 w-4 h-4 rounded-full ring-4 ring-background ${
                    idx === 0
                      ? 'bg-secondary shadow-[0_0_12px] shadow-secondary'
                      : 'bg-primary'
                  }`}
                />

                <div className="glass rounded-2xl p-6 transition-colors duration-300 hover:border-primary/40">
                  <div className="flex flex-wrap justify-between items-center gap-x-4 gap-y-2 mb-4">
                    <span className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-xs font-medium text-accent-text">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.period}
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                      <MapPin className="w-3.5 h-3.5" />
                      {item.location}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold">
                    {item.role}
                  </h3>

                  <p className="text-accent-text font-medium mb-4">
                    {item.company}
                  </p>

                  <ul className="space-y-2">
                    {item.points.map((point) => (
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
