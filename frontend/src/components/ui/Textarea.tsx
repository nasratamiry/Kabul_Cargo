import { TextareaHTMLAttributes, forwardRef } from "react";

interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className"> {
  label: string;
  error?: string;
  id?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, id, ...props }, ref) => {
    const textareaId = id ?? label.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="space-y-1">
        <label htmlFor={textareaId} className="block text-sm font-medium text-neutral-700">
          {label}
        </label>
        <textarea
          ref={ref}
          id={textareaId}
          dir="auto"
          rows={4}
          className={`block w-full rounded-lg border px-4 py-3 text-base text-neutral-900 placeholder-neutral-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-y ${
            error ? "border-red-500" : "border-neutral-300"
          }`}
          {...props}
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
