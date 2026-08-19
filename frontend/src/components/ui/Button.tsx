import { ReactNode, ButtonHTMLAttributes } from "react";
import { Link } from "@/i18n/navigation";

type ButtonVariant = "primary" | "secondary" | "cta" | "light";

interface BaseButtonProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

interface ButtonAsButton extends BaseButtonProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {
  href?: never;
}

interface ButtonAsLink extends BaseButtonProps {
  href: string;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-white shadow-lg hover:bg-accent-600 hover:scale-105 active:scale-95 transition-all duration-200 focus:ring-accent-500 border-transparent",
  secondary:
    "bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-white transition-all duration-200 focus:ring-primary-500",
  cta: "bg-accent text-white shadow-lg hover:bg-accent-600 hover:scale-105 active:scale-95 transition-all duration-200 focus:ring-accent-500 border-transparent",
  light:
    "bg-transparent text-white border-2 border-white hover:bg-white hover:text-primary transition-all duration-200 focus:ring-white/50",
};

const BASE_STYLES =
  "inline-flex items-center justify-center px-6 py-3 text-sm font-semibold rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2";

function getButtonStyles(variant: ButtonVariant, className?: string): string {
  return `${BASE_STYLES} ${VARIANT_STYLES[variant]} ${className ?? ""}`.trim();
}

export function Button({
  variant = "primary",
  children,
  className = "",
  ...props
}: ButtonProps) {
  const styles = getButtonStyles(variant, className);

  if ("href" in props && props.href) {
    return <Link href={props.href} className={styles}>{children}</Link>;
  }

  return (
    <button type="button" className={styles} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
