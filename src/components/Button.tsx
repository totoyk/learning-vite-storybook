type ButtonVariant = "primary" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border border-[rgba(50,143,151,0.3)] bg-[rgba(79,184,178,0.14)] text-(--lagoon-deep) hover:bg-[rgba(79,184,178,0.24)] hover:-translate-y-0.5",
  ghost:
    "border border-[rgba(23,58,64,0.2)] bg-white/50 text-(--sea-ink) hover:-translate-y-0.5 hover:border-[rgba(23,58,64,0.35)]",
  danger:
    "border border-[rgba(180,40,40,0.3)] bg-[rgba(220,60,60,0.1)] text-red-600 hover:bg-[rgba(220,60,60,0.2)] hover:-translate-y-0.5",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export default function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  onClick,
  children,
}: ButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={[
        "inline-flex items-center justify-center rounded-full font-semibold no-underline",
        "transition disabled:pointer-events-none disabled:opacity-40",
        variantClasses[variant],
        sizeClasses[size],
      ].join(" ")}
    >
      {children}
    </button>
  );
}
