"use client";

import { useState } from "react";

export default function Home() {
  const [status, setStatus] = useState("Not connected");
  const [loading, setLoading] = useState(false);

  async function checkBackend() {
    setLoading(true);
    setStatus("Connecting...");

    try {
      const response = await fetch(   
        "http://127.0.0.1:8000/api/health"
      );

      if (!response.ok) {
        throw new Error("Backend request failed");
      }

      const data = await response.json();

      if (data.status === "healthy") {
        setStatus("Backend connected ✓");
      } else {
        setStatus("Backend responded, but is unhealthy");
      }
    } catch (error) {
      console.error(error);
      setStatus("Could not connect to backend");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-5xl px-6 py-20">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold">
            R
          </div>

          <div>
            <h1 className="text-xl font-bold">
              RepoPilot
            </h1>

            <p className="text-sm text-gray-500">
              AI Codebase Intelligence
            </p>
          </div>
        </div>

        {/* Hero */}
        <section className="mt-20">

          <p className="mb-4 text-sm font-medium text-blue-400">
            AI-POWERED DEVELOPER PLATFORM
          </p>

          <h2 className="max-w-3xl text-5xl font-bold leading-tight">
            Understand your entire
            <span className="text-blue-500">
              {" "}codebase with AI.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400">
            Connect your GitHub repository and let RepoPilpot
            analyze your code, explain architecture, generate
            documentation and answer questions about your project.
          </p>

        </section>

        {/* Connection Card */}
        <section className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">

          <h3 className="text-lg font-semibold">
            Backend Connection
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Test the connection between the RepoPilot frontend
            and FastAPI backend.
          </p>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">

            <button
              onClick={checkBackend}
              disabled={loading}
              className="rounded-xl bg-blue-600 px-6 py-3 font-medium transition hover:bg-blue-500 disabled:opacity-50"
            >
              {loading
                ? "Connecting..."
                : "Test Backend Connection"}
            </button>

            <span className="text-sm text-gray-400">
              {status}
            </span>

          </div>

        </section>

        {/* Features */}
        <section className="mt-16">

          <h3 className="text-2xl font-bold">
            What RepoPilot will do
          </h3>

          <div className="mt-6 grid gap-4 md:grid-cols-3">

            <Feature
              title="Codebase AI"
              description="Ask questions about your entire repository."
            />

            <Feature
              title="Repository Analysis"
              description="Understand files, modules and dependencies."
            />

            <Feature
              title="Documentation"
              description="Generate technical documentation automatically."
            />

          </div>

        </section>

      </div>
    </main>
  );
}


function Feature({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-6">
      <h4 className="font-semibold">
        {title}
      </h4>

      <p className="mt-2 text-sm leading-6 text-gray-500">
        {description}
      </p>
    </div>
  );
}