import type { Metadata } from "next";
import Link from "next/link";
import ClearStoredData from "../components/ClearStoredData";
import { AI_OUTPUT_NOTICE } from "@/lib/notices";

export const metadata: Metadata = {
  title: "Privacy — Prompt Playground",
  description:
    "How Prompt Playground handles model output, prompts, and API keys stored in the browser.",
};

export default function PrivacyPage() {
  return (
    <main className="privacy-page">
      <p>
        <Link className="nav-link" href="/">
          ← Playground
        </Link>
      </p>
      <h1>Privacy</h1>
      <section className="privacy-section">
        <h2 className="label">AI output</h2>
        <p>{AI_OUTPUT_NOTICE}</p>
      </section>
      <section className="privacy-section">
        <h2 className="label">Stored in this browser</h2>
        <p>
          This site is a static page. It does not run a server that stores your
          prompts or keys. The API key you enter is kept in localStorage under{" "}
          <span className="mono">pp_key</span>. Output history is kept under{" "}
          <span className="mono">pp_archive</span>. A run sends the prompt, and
          the key, only to the provider you selected.
        </p>
        <ClearStoredData />
      </section>
    </main>
  );
}
