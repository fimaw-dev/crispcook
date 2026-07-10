"use client";

export function PrintButton() {
  return (
    <button 
      onClick={() => window.print()} 
      className="no-print mt-4 rounded-lg bg-ink-100 px-4 py-2 text-sm font-semibold text-ink-700 hover:bg-ink-200"
    >
      🖨️ Print Page
    </button>
  );
}
