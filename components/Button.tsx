type ButtonProps = {
  href: string;
  variant?: "primary" | "ghost";
  children: React.ReactNode;
};

const variants = {
  primary: "bg-brand-blue text-white",
  ghost: "bg-ghost text-on-ghost",
};

export default function Button({ href, variant = "primary", children }: ButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className={`min-w-[220px] rounded-md px-5 py-[11px] text-center text-[14px] font-semibold no-underline ${variants[variant]}`}
    >
      {children}
    </a>
  );
}
