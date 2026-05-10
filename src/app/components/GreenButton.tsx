import { ButtonHTMLAttributes } from 'react';
import { cn } from '../lib/utils';

interface GreenButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outlined' | 'text';
  fullWidth?: boolean;
}

export default function GreenButton({
  variant = 'primary',
  fullWidth = false,
  className,
  children,
  disabled,
  ...props
}: GreenButtonProps) {
  const baseStyles = "h-[52px] rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] text-white hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]",
    outlined: "border-2 border-[#2E7D32] text-[#2E7D32] hover:bg-[#F1F8E9] active:bg-[#C8E6C9]",
    text: "text-[#2E7D32] hover:bg-[#F1F8E9] active:bg-[#C8E6C9]"
  };

  return (
    <button
      className={cn(
        baseStyles,
        variants[variant],
        fullWidth ? "w-full" : "px-8",
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
