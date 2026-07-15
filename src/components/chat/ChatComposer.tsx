"use client";

import { Send } from "lucide-react";
import { FormEvent, KeyboardEvent, useRef } from "react";

interface ChatComposerProps {
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

export function ChatComposer({ value, disabled, onChange, onSubmit }: ChatComposerProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      onSubmit();
    }
  };

  return (
    <form onSubmit={submit} className="sticky bottom-0 border-t border-stone-200/80 bg-[#f8f4ee]/90 px-4 py-4 backdrop-blur md:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-3xl border border-stone-300 bg-white p-2 shadow-[0_24px_80px_rgba(72,55,40,0.10)] focus-within:ring-2 focus-within:ring-amber-800/30">
          <label htmlFor="message" className="sr-only">Scrivi un messaggio</label>
          <textarea
            ref={textareaRef}
            id="message"
            value={value}
            disabled={disabled}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={handleKeyDown}
            rows={2}
            placeholder="Scrivi una richiesta HR…"
            className="max-h-40 min-h-16 w-full resize-none rounded-2xl bg-transparent px-4 py-3 text-stone-900 outline-none placeholder:text-stone-400 disabled:cursor-not-allowed"
          />
          <div className="flex items-center justify-between gap-3 px-2 pb-1">
            <p className="text-xs text-stone-500">Invio per mandare, Shift+Invio per andare a capo.</p>
            <button
              type="submit"
              disabled={disabled || value.trim().length === 0}
              className="inline-flex items-center gap-2 rounded-full bg-stone-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-amber-900 focus:outline-none focus:ring-2 focus:ring-amber-800 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-stone-300"
            >
              Invia <Send className="size-4" aria-hidden />
            </button>
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-stone-500">Prototipo locale: non inserire dati personali reali. Le informazioni mostrate sono fittizie.</p>
      </div>
    </form>
  );
}
