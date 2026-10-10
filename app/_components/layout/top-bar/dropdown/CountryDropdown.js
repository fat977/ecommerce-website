"use client";
import { useDropdownContext } from "@/app/contexts/DropdownContext";
import BaseDropdown from "./Dropdown";

const countries = [
  { key: "EG", label: "Egypt", flag: "🇪🇬" },
  { key: "US", label: "United States", flag: "🇺🇸" },
  { key: "SA", label: "Saudi Arabia", flag: "🇸🇦" },
];

export default function CountryDropdown() {
  const { country, setCountry } = useDropdownContext();

  return (
    <BaseDropdown
      items={countries}
      selected={country}
      onSelect={(c) => setCountry(c.key)}
      renderTrigger={(selected) => selected}
      renderItem={(c) => (
        <div className="flex gap-3 items-center">
          <span aria-hidden="true">{c.flag}</span>
          {c.label}
        </div>
      )}
      width="w-40"
    />
  );
}
