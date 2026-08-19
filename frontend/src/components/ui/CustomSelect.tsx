"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

export interface CustomSelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  label: string;
  options: CustomSelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  id?: string;
}

export function CustomSelect({
  label,
  options,
  value,
  onChange,
  placeholder = "Select an option",
  error,
  id,
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectId = id ?? label.toLowerCase().replace(/\s+/g, "-");
  const selectedLabel = value ? options.find((o) => o.value === value)?.label : null;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative space-y-1">
      <label
        htmlFor={selectId}
        className="block text-sm font-medium text-neutral-700"
      >
        {label}
      </label>
      <button
        type="button"
        id={selectId}
        onClick={() => setIsOpen((v) => !v)}
        className={`flex w-full items-center justify-between gap-2 rounded-lg border px-4 py-3 text-base text-start transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-0 focus:border-transparent bg-white min-h-[48px] ${
          error ? "border-red-500" : "border-neutral-300 hover:border-neutral-400"
        }`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-labelledby={`${selectId}-label`}
      >
        <span className={!selectedLabel ? "text-neutral-400" : "text-neutral-900"}>
          {selectedLabel ?? placeholder}
        </span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-neutral-500 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          aria-hidden
        />
      </button>
      {isOpen && (
        <ul
          role="listbox"
          className="absolute z-50 mt-1 w-full max-h-60 overflow-y-auto rounded-lg border border-neutral-200 bg-white py-1 shadow-lg focus:outline-none"
          style={{ insetInlineStart: 0 }}
        >
          {options.map((opt) => (
            <li
              key={opt.value}
              role="option"
              aria-selected={value === opt.value}
              onClick={() => {
                onChange(opt.value);
                setIsOpen(false);
              }}
              className={`cursor-pointer px-4 py-3 text-base transition-colors ${
                value === opt.value
                  ? "bg-primary-50 text-primary-700 font-medium"
                  : "text-neutral-900 hover:bg-neutral-50"
              }`}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
