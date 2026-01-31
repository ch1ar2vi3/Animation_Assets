"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface NavButtonProps {
  onClick: () => void;
  label: string;
}

export function BackButton({ onClick, label }: NavButtonProps) {
  return (
    <button
      onClick={onClick}
      className="group flex items-center gap-2 rounded-full bg-zinc-100 px-6 py-3 text-sm font-medium text-zinc-900 transition-all hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-50 dark:hover:bg-zinc-700"
    >
      <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
      {label}
    </button>
  );
}

export function NextButton({ onClick, label }: NavButtonProps) {
  return (
    <button
      onClick={onClick}
      className="group flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-zinc-50 transition-all hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
    >
      {label}
      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </button>
  );
}
