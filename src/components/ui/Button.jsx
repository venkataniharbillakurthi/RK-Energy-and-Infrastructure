import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export function Button({
  children,
  to,
  href,
  onClick,
  variant = "primary",
  className,
  type = "button",
  ...props
}) {
  const styles = {
    primary:
      "bg-gradient-to-b from-petal-light via-petal to-petal-deep text-ink font-semibold shadow-[0_0_24px_rgba(201,162,39,0.28)] hover:brightness-110",
    navy: "bg-navy text-white hover:bg-navy/85 border border-white/10",
    ghost:
      "border border-petal/35 bg-white/5 text-silver hover:border-petal hover:text-petal-light",
    link: "text-petal-light hover:text-petal underline-offset-4 hover:underline px-0",
  };

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-2.5 text-sm transition-all duration-300 hover:-translate-y-0.5",
    styles[variant],
    className
  );

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  );
}
