import { type InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className, ...props }, ref) {
    return (
      <input
        ref={ref}
        className={cn(
          "w-full rounded-lg border border-surface-border bg-surface-elevated px-4 py-3 text-content",
          "placeholder:text-content-muted/60",
          "transition-colors duration-200",
          "focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent/20",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
    );
  },
);

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(function Textarea({ className, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      className={cn(
        "w-full resize-y rounded-lg border border-surface-border bg-surface-elevated px-4 py-3 text-content",
        "placeholder:text-content-muted/60",
        "transition-colors duration-200",
        "focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent/20",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "min-h-[140px]",
        className,
      )}
      {...props}
    />
  );
});

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export function Label({ children, required, className, ...props }: LabelProps) {
  return (
    <label
      className={cn("mb-2 block text-sm font-medium text-content", className)}
      {...props}
    >
      {children}
      {required && <span className="ml-1 text-brand-accent">*</span>}
    </label>
  );
}

interface FormFieldProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}

export function FormField({
  label,
  htmlFor,
  required,
  error,
  children,
}: FormFieldProps) {
  return (
    <div>
      <Label htmlFor={htmlFor} required={required}>
        {label}
      </Label>
      {children}
      {error && (
        <p className="mt-1.5 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  children?: React.ReactNode;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select({ className, children, ...props }, ref) {
    return (
      <select
        ref={ref}
        className={cn(
          "w-full rounded-lg border border-surface-border bg-surface-elevated px-4 py-3 text-content",
          "transition-colors duration-200",
          "focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent/20",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      >
        {children}
      </select>
    );
  },
);
