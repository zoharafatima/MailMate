"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [tone, setTone] = useState("Professional");
  const [activeTab, setActiveTab] = useState("Polish Email");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async (action: string) => {
  if (!email.trim()) {
    setError("Please enter some text first.");
    return;
  }

  setLoading(true);
  setError("");
  setResult("");

  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        action,
        tone,
      }),
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || "Something went wrong.");
    }

    if (!response.body) {
      throw new Error("Streaming is not supported by this response.");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      const chunk = decoder.decode(value, { stream: true });

      console.log(
         new Date().toLocaleTimeString(),
         "Frontend received chunk:",
         chunk
      );

      setResult((previous) => previous + chunk);
    }

    const remaining = decoder.decode();

    if (remaining) {
      setResult((previous) => previous + remaining);
    }

  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Unable to generate response."
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-[#f8f9fc] text-gray-800">

      <div className="flex min-h-screen">

        {/* SIDEBAR */}
        <aside className="hidden w-64 flex-col border-r border-gray-200 bg-white px-6 py-8 md:flex">

          <h1 className="text-2xl font-bold tracking-tight text-indigo-600">
            MailMate<span className="text-gray-800">.</span>
          </h1>

          <p className="mt-2 text-xs text-gray-400">
            YOUR AI EMAIL COMPANION
          </p>

          <div className="mt-12">
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Workspace
            </p>

            {["Dashboard", "Compose", "History", "Settings"].map((item) => (
              <button
                key={item}
                onClick={() => setActiveTab(item === "Dashboard" ? "Polish Email" : item)}
                className={`mb-2 w-full rounded-xl px-4 py-3 text-left text-sm transition ${
                  (item === "Dashboard" && activeTab === "Polish Email") ||
                  activeTab === item
                    ? "bg-indigo-50 font-semibold text-indigo-600"
                    : "text-gray-500 hover:bg-gray-50"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-auto rounded-2xl bg-indigo-50 p-4">
            <p className="text-sm font-semibold text-indigo-700">
              Write with confidence.
            </p>
            <p className="mt-2 text-xs leading-5 text-gray-500">
              Make every email clearer, smarter and more professional.
            </p>
          </div>

        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 px-6 py-8 md:px-12">

          {/* HEADER */}
          <header className="flex items-center justify-between">

            <div>
              <p className="text-sm text-gray-400">
                Workspace / {activeTab}
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                Welcome back!
              </h2>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-600">
              Z
            </div>

          </header>

          {/* HERO */}
          <section className="mx-auto mt-14 max-w-4xl">

            <div className="text-center">

              <span className="rounded-full bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-600">
                YOUR PERSONAL EMAIL ASSISTANT
              </span>

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
                Your words,
                <span className="text-indigo-600"> polished.</span>
              </h1>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500 md:text-base">
                Writing professional emails doesn't have to be difficult.
                Let MailMate help you communicate with clarity and confidence.
              </p>

            </div>

            {/* EMAIL EDITOR */}
            <div className="mt-12 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">

              <div className="flex flex-wrap items-center justify-between gap-3">

                <h3 className="font-semibold text-gray-800">
                  What would you like to write today?
                </h3>

                <span className="text-xs text-gray-400">
                  {email.length} characters
                </span>

              </div>

              {/* INPUT */}
              <textarea
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Paste your email, draft or the message you received here..."
                className="mt-6 min-h-52 w-full resize-y rounded-xl border border-gray-200 bg-gray-50 p-5 text-sm leading-7 outline-none transition placeholder:text-gray-400 focus:border-indigo-400 focus:bg-white"
              />

              {/* TONE SELECTOR */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">

                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Choose your tone
                  </label>

                  <select
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className="ml-3 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-400"
                  >
                    <option>Professional</option>
                    <option>Friendly</option>
                    <option>Polite</option>
                    <option>Confident</option>
                    <option>Casual</option>
                    <option>Formal</option>
                  </select>
                </div>

                <button
                  onClick={() => setEmail("")}
                  className="text-sm text-gray-400 transition hover:text-red-500"
                >
                  Clear text
                </button>

              </div>

              {/* ACTION BUTTONS */}
              <div className="mt-8 flex flex-wrap gap-3">

                <button
                  onClick={() => {
                    setActiveTab("Polish Email");
                    handleGenerate("polish");
                  }}
                  className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                  disabled={loading}
                >
                  {loading ? "Processing..." : "Polish Email"}
                </button>

                <button
                  onClick={() => {
                    setActiveTab("Generate Reply");
                    handleGenerate("reply");
                  }}
                  className="rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                  disabled={loading}
                >
                  {loading ? "Processing..." : "Generate Reply"}
                </button>

                <button
                  onClick={() => {
                    setActiveTab("Shorten Email");
                    handleGenerate("shorten");
                  }}
                  className="rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                  disabled={loading}
                >
                  {loading ? "Processing..." : "Shorten Email"}
                </button>

              </div>

            </div>

            {/* RESULT AREA */}
            <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 md:p-8">

              <div className="flex items-center justify-between">

                <h3 className="font-semibold text-gray-800">
                  Your improved email
                </h3>

                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-600">
                  AI Preview
                </span>

              </div>

              <div className="mt-5 min-h-28 rounded-xl bg-gray-50 p-5 text-sm leading-7 text-gray-500">

                {error && (
  <p className="mb-3 text-sm text-red-500">
    {error}
  </p>
)}

{result || "Your polished email will appear here..."}
              </div>

            </div>

          </section>

          <footer className="mt-16 pb-6 text-center text-xs text-gray-400">
            Made with care by MailMate.
          </footer>

        </main>

      </div>

    </div>
  );
}