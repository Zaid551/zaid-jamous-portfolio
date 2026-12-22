export const Button = ({
  className = "",
  size = "default",
  href,
  children,
  ...props
}) => {
  const baseClasses =
    "relative overflow-hidden font-medium rounded-full bg-primary focus:outline-none text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary hover:bg-primary/90 cursor-pointer shadow-lg shadow-primary/25 transition-colors";
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    default: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };
  const classes = `${baseClasses} ${sizeClasses[size]} ${className}`;
  const content = (
    <span className="relative flex justify-center items-center gap-2">
      {children}
    </span>
  );

  // With an href it renders a real link (valid HTML, works with keyboard).
  if (href) {
    return (
      <a href={href} className={`inline-block text-center ${classes}`} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
};