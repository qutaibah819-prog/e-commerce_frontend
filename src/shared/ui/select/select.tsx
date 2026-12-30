"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

export interface SelectProps {
  label?: string;
  options: string[];
  onChange?: (value: string) => void;
}

export default function Select({
  label,
  options = [],
  onChange,
}: SelectProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selected, setSelected] = useState<string>(label  || "");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option: string) => {
    setSelected(option);
    setIsOpen(false);
    if (onChange) onChange(option);
  };

  return (
    <div ref={dropdownRef} className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#170F49] hover:text-primary transition-colors cursor-pointer"
      >
        <span>{selected}</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <ul
          role="listbox"
          className="absolute right-0 mt-2 w-28 origin-top-right rounded-lg bg-white py-1 shadow-lg ring-1 ring-black/5 z-50"
        >
          {options.map((option) => (
            <li key={option} role="option" aria-selected={selected === option}>
              <button
                type="button"
                onClick={() => handleSelect(option)}
                className={`w-full text-left px-3 py-1.5 text-sm transition-colors ${
                  selected === option
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-[#170F49] hover:bg-gray-100"
                }`}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
