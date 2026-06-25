import type { ButtonHTMLAttributes, ReactNode } from "react";

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  icon: ReactNode;
};

export function IconButton({ label, icon, ...buttonProps }: IconButtonProps) {
  return (
    <button className="icon-button" aria-label={label} title={label} {...buttonProps}>
      {icon}
    </button>
  );
}
