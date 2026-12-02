"use client";

import { writeStorage } from "@/lib/browser-store";

export default function ClearStoredData() {
  function clearStoredData() {
    const confirmed = window.confirm(
      "Clear your API key and output history from this browser?"
    );
    if (!confirmed) return;
    writeStorage("pp_key", null);
    writeStorage("pp_archive", null);
  }

  return (
    <button type="button" className="btn" onClick={clearStoredData}>
      Clear my key & history
    </button>
  );
}
