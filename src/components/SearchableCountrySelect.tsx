"use client";

import { useState, useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Check, ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Country } from "@/shared/models/types";

interface SearchableCountrySelectProps {
  countries?: Country[];
  value: string;
  onChange: (code: string) => void;
  placeholder?: string;
}

export function SearchableCountrySelect({
  countries = [],
  value,
  onChange,
  placeholder = "Select country...",
}: SearchableCountrySelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = countries.find((c) => c.code === value);

  const filtered = countries.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.code.toLowerCase().includes(search.toLowerCase())
  );

  // Close on click outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setSearch("");
      }
    }
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  // Focus input when opened
  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <Button
        type="button"
        variant="outline"
        role="combobox"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="w-[220px] justify-between border-amber-500/20 bg-card text-left font-normal"
      >
        {selected ? (
          <span className="truncate">
            {selected.flag_emoji} {selected.name}
          </span>
        ) : (
          <span className="text-muted-foreground">{placeholder}</span>
        )}
        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
      </Button>

      {open && (
        <div className="absolute z-50 top-full mt-1 w-[320px] rounded-md border border-amber-500/20 bg-card shadow-lg">
          <div className="p-2 border-b border-amber-500/10">
            <Input
              ref={inputRef}
              placeholder="Search countries..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 text-sm border-amber-500/20 focus-visible:ring-amber-500/30"
            />
          </div>
          <div className="max-h-60 overflow-y-auto p-1">
            <button
              type="button"
              className={`w-full text-left px-3 py-2 text-sm rounded-md flex items-center gap-2 hover:bg-amber-500/10 ${
                value === "" ? "bg-amber-500/10 text-amber-600 font-medium" : "text-foreground"
              }`}
              onClick={() => {
                onChange("");
                setOpen(false);
                setSearch("");
              }}
            >
              <Check className={`h-4 w-4 ${value === "" ? "opacity-100" : "opacity-0"}`} />
              All Countries
            </button>
            {filtered.length === 0 && (
              <p className="px-3 py-4 text-sm text-muted-foreground text-center">
                No countries found
              </p>
            )}
            {filtered.map((c) => (
              <button
                key={c.code}
                type="button"
                className={`w-full text-left px-3 py-2 text-sm rounded-md flex items-center gap-2 hover:bg-amber-500/10 ${
                  value === c.code ? "bg-amber-500/10 text-amber-600 font-medium" : "text-foreground"
                }`}
                onClick={() => {
                  onChange(c.code);
                  setOpen(false);
                  setSearch("");
                }}
              >
                <Check className={`h-4 w-4 ${value === c.code ? "opacity-100" : "opacity-0"}`} />
                {c.flag_emoji} {c.name}
                <span className="ml-auto text-xs text-muted-foreground">{c.code}</span>
              </button>
            ))}
          </div>
          <div className="p-1.5 border-t border-amber-500/10 text-center">
            <span className="text-xs text-muted-foreground">{countries.length} countries</span>
          </div>
        </div>
      )}
    </div>
  );
}
