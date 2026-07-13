"use client";

import { useEffect, useRef, useState } from "react";

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  onSearch: (value: string) => void;

  placeholder?: string;
  historyKey?: string;
  maxHistory?: number;
};

export function SearchInput({
  value,
  onChange,
  onSearch,
  placeholder,
  historyKey = "search-history",
  maxHistory = 5,
}: SearchInputProps) {
  const [history, setHistory] = useState<string[]>([]);
  const [show, setShow] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // 🔵 carregar histórico
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const stored = localStorage.getItem(historyKey);
      if (!stored) return;

      const parsed = JSON.parse(stored);

      if (Array.isArray(parsed)) {
        setHistory(parsed);
      }
    } catch {
      setHistory([]);
    }
  }, [historyKey]);

  // 🔵 salvar item no histórico
  function saveHistory(term: string) {
    const clean = term.trim();
    if (!clean) return;

    try {
      const stored = localStorage.getItem(historyKey);
      let list: string[] = stored ? JSON.parse(stored) : [];

      if (!Array.isArray(list)) list = [];

      list = list.filter((i) => i !== clean);
      list.unshift(clean);
      list = list.slice(0, maxHistory);

      localStorage.setItem(historyKey, JSON.stringify(list));
      setHistory(list);
    } catch {
      const fallback = [clean];
      localStorage.setItem(historyKey, JSON.stringify(fallback));
      setHistory(fallback);
    }
  }

  // ❌ remover item específico
  function removeItem(term: string) {
    const updated = history.filter((item) => item !== term);

    localStorage.setItem(historyKey, JSON.stringify(updated));
    setHistory(updated);
  }

  // 🧹 limpar tudo
  function clearHistory() {
    localStorage.removeItem(historyKey);
    setHistory([]);
  }

  // 🔵 busca principal
  function handleSearch(term: string) {
    const clean = term.trim();
    if (!clean) return;

    saveHistory(clean);
    onSearch(clean);
    setShow(false);
  }

  // 🔵 fechar ao clicar fora
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setShow(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={wrapperRef} className="relative w-full max-w-md">
      {/* INPUT */}
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setShow(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSearch(value);
        }}
        placeholder={placeholder}
        className="w-full border rounded-lg px-3 py-2 bg-gray-100 text-black outline-none focus:ring-2 focus:ring-blue-400"
      />

      {/* DROPDOWN */}
      {show && history.length > 0 && (
        <div className="absolute z-50 mt-1 w-full bg-white border rounded-lg shadow-md overflow-hidden">
          {/* header */}
          <div className="flex items-center justify-between px-3 py-2 border-b">
            <span className="text-xs text-gray-500">
              Pesquisas recentes
            </span>

            <button
              onClick={clearHistory}
              className="text-xs text-red-500 hover:underline"
            >
              Limpar
            </button>
          </div>

          {/* items */}
          {history.map((item) => (
            <div
              key={item}
              className="flex items-center justify-between px-3 py-2 hover:bg-gray-100"
            >
              {/* clicar para buscar */}
              <button
                onMouseDown={() => {
                  onChange(item);
                  handleSearch(item);
                }}
                className="text-left flex-1 text-black flex items-center gap-2"
              >
                 {item}
              </button>

              {/* remover item */}
              <button
                onClick={() => removeItem(item)}
                className="text-gray-400 hover:text-red-500 text-sm"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}