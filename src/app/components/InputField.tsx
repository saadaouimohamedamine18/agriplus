import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '../lib/utils';

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, error, className, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-[#1B5E20] text-sm mb-2">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            "w-full h-12 px-4 rounded-xl bg-white border-2 border-[#C8E6C9]",
            "text-[#1B5E20] placeholder:text-[#4E4E4E]/50",
            "focus:border-[#2E7D32] focus:outline-none focus:ring-2 focus:ring-[#4CAF50]/20",
            "transition-all duration-200",
            error && "border-[#D32F2F] focus:border-[#D32F2F] focus:ring-[#D32F2F]/20",
            className
          )}
          {...props}
        />
        {error && (
          <p className="text-[#D32F2F] text-xs mt-1">{error}</p>
        )}
      </div>
    );
  }
);

InputField.displayName = 'InputField';

export default InputField;
