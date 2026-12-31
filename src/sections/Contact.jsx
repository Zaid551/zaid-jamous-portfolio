import { useState } from 'react';
import { Mail, MapPin, Send, Check, Copy } from 'lucide-react';
import { GithubLogo, LinkedinLogo } from '@phosphor-icons/react';
import { Button } from '@/components/Button';
import { SectionHeading, Accent } from '@/components/SectionHeading';
import { SigilRings } from '@/components/art/SigilRings';
import { FloatingFeathers } from '@/components/art/CrowFeathers';
// import { Feather } from '@/components/art/Feather';

const EMAIL = 'zaidjam512@gmail.com';

const contactInfo = [
	{
		icon: Mail,
		label: 'Email',
		value: EMAIL,
		href: `mailto:${EMAIL}`,
		copy: true,
	},
	{
		icon: MapPin,
		label: 'Location',
		value: 'Latakia, Syria',
	},
];

const socials = [
	{ icon: GithubLogo, href: 'https://github.com/Zaid551', label: 'GitHub' },
	{
		icon: LinkedinLogo,
		href: 'https://linkedin.com/in/zaid-jamous-530543273',
		label: 'LinkedIn',
	},
];

const inputClass =
	'w-full rounded-xl bg-muted/50 border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground/60 transition-colors focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/40';

const validate = ({ name, email, message }) => {
	const errors = {};
	if (name.trim().length < 2) errors.name = 'Please enter your name.';
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
		errors.email = 'Please enter a valid email address.';
	if (message.trim().length < 10)
		errors.message = 'Your message should be at least 10 characters.';
	return errors;
};

export const Contact = () => {
	const [form, setForm] = useState({ name: '', email: '', message: '' });
	const [errors, setErrors] = useState({});
	const [sent, setSent] = useState(false);
	const [copied, setCopied] = useState(false);

	const copyEmail = async () => {
		try {
			await navigator.clipboard.writeText(EMAIL);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch {
			// Clipboard not available: the email is still a normal mailto link.
		}
	};

	const handleChange = (e) => {
		const { name, value } = e.target;
		setForm((prev) => ({ ...prev, [name]: value }));
		if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
		if (sent) setSent(false);
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		const found = validate(form);
		setErrors(found);
		if (Object.keys(found).length > 0) return;

		// Opens the visitor's email app with the message filled in.
		// To send without an email app, replace this with a fetch() to a form
		// service (Formspree, EmailJS, ...) or to your own backend.
		const subject = `Portfolio message from ${form.name.trim()}`;
		const body = `${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`;
		window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
			subject,
		)}&body=${encodeURIComponent(body)}`;
		setSent(true);
	};

	return (
		<section id="contact" className="py-20 md:py-24 relative overflow-hidden">
			{/* Atmosphere: soft crimson light, one faint ring and one feather */}
			<div aria-hidden="true" className="pointer-events-none absolute inset-0">
				<SigilRings
					animated={false}
					className="absolute -left-56 top-1/2 hidden w-[640px] -translate-y-1/2 opacity-[0.22] lg:block"
				/>
			</div>
			<FloatingFeathers/>
			<div className="container mx-auto px-6 relative z-10">
				<div className="grid lg:grid-cols-2 gap-16 items-start">
					{/* Left Column - Text & Contact Info */}
					<div className="space-y-8">
						<SectionHeading index="05" label="Contact">
							Let's build something <Accent>worth shipping.</Accent>
						</SectionHeading>

						<p className="text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
							I'm open to junior Full-Stack and Front-End opportunities. Send me
							a message about a role, a project, or just to say hi, and I'll get
							back to you.
						</p>

						<div className="space-y-4 animate-fade-in animation-delay-300">
							{contactInfo.map((item) => (
								<div
									key={item.label}
									className="group glass rounded-2xl p-4 flex items-center gap-4"
								>
									<div className="w-12 h-12 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center transition-colors group-hover:bg-primary/20">
										<item.icon className="w-6 h-6 text-secondary" />
									</div>
									<div className="min-w-0">
										<p className="text-sm text-muted-foreground">
											{item.label}
										</p>
										{item.href ? (
											<a
												href={item.href}
												className="font-medium break-all hover:text-accent-text transition-colors"
											>
												{item.value}
											</a>
										) : (
											<p className="font-medium">{item.value}</p>
										)}
									</div>
									{item.copy && (
										<button
											type="button"
											onClick={copyEmail}
											aria-label="Copy email address"
											className="ml-auto shrink-0 inline-flex items-center gap-2 rounded-full glass px-3 py-2 text-xs font-medium hover:text-accent-text transition-colors"
										>
											{copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
											{copied ? 'Copied' : 'Copy'}
										</button>
									)}
								</div>
							))}
						</div>

						<div className="flex items-center gap-4 animate-fade-in animation-delay-400">
							<span className="text-sm text-muted-foreground">Find me on: </span>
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

					{/* Right Column - Form */}
					<form
						onSubmit={handleSubmit}
						noValidate
						className="glass rounded-3xl p-6 md:p-8 glow-border space-y-6 animate-fade-in animation-delay-200"
					>
						<div className="space-y-2">
							<label htmlFor="name" className="text-sm font-medium">
								Name
							</label>
							<input
								id="name"
								name="name"
								type="text"
								autoComplete="name"
								value={form.name}
								onChange={handleChange}
								placeholder="Your name"
								aria-invalid={!!errors.name}
								aria-describedby={errors.name ? 'name-error' : undefined}
								className={inputClass}
							/>
							{errors.name && (
								<p id="name-error" className="text-sm text-accent-text">
									{errors.name}
								</p>
							)}
						</div>

						<div className="space-y-2">
							<label htmlFor="email" className="text-sm font-medium">
								Email
							</label>
							<input
								id="email"
								name="email"
								type="email"
								autoComplete="email"
								value={form.email}
								onChange={handleChange}
								placeholder="you@example.com"
								aria-invalid={!!errors.email}
								aria-describedby={errors.email ? 'email-error' : undefined}
								className={inputClass}
							/>
							{errors.email && (
								<p id="email-error" className="text-sm text-accent-text">
									{errors.email}
								</p>
							)}
						</div>

						<div className="space-y-2">
							<label htmlFor="message" className="text-sm font-medium">
								Message
							</label>
							<textarea
								id="message"
								name="message"
								rows={5}
								value={form.message}
								onChange={handleChange}
								placeholder="Tell me about your project or role..."
								aria-invalid={!!errors.message}
								aria-describedby={errors.message ? 'message-error' : undefined}
								className={`${inputClass} resize-none`}
							/>
							{errors.message && (
								<p id="message-error" className="text-sm text-accent-text">
									{errors.message}
								</p>
							)}
						</div>

						<Button size="lg" type="submit" className="w-full">
							Send message <Send className="w-5 h-5" />
						</Button>

						<p
							role="status"
							aria-live="polite"
							className={`text-sm flex items-center gap-2 text-green-400 ${
								sent ? '' : 'hidden'
							}`}
						>
							<Check className="w-4 h-4" />
							Your email app should open with the message ready to send.
						</p>
					</form>
				</div>
			</div>
		</section>
	);
};
