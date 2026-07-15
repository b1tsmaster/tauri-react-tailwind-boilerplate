import { useState } from "react";
import reactLogo from "./assets/react.svg";
import { invoke } from "@tauri-apps/api/core";

function App() {
  const [greetMsg, setGreetMsg] = useState("");
  const [name, setName] = useState("");

  async function greet() {
    // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
    setGreetMsg(await invoke("greet", { name }));
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12 text-slate-100">
      <section className="w-full max-w-5xl rounded-3xl border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-cyan-950/30 backdrop-blur">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm font-medium text-cyan-200">
              Desktop starter powered by Tauri 2.0
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Tauri + React + Tailwind
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                A ready-to-run desktop app starter with a Rust backend, a React frontend,
                and Tailwind utility styling.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 text-sm text-slate-200">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                Tauri 2
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                React 19
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                Tailwind 4
              </span>
            </div>

            <div className="flex items-center gap-5">
              <a href="https://tauri.app" target="_blank" rel="noreferrer">
                <img
                  src="/tauri.svg"
                  className="h-16 w-16 transition-transform duration-300 hover:-translate-y-1"
                  alt="Tauri logo"
                />
              </a>
              <a href="https://react.dev" target="_blank" rel="noreferrer">
                <img
                  src={reactLogo}
                  className="h-16 w-16 transition-transform duration-300 hover:-translate-y-1"
                  alt="React logo"
                />
              </a>
              <a href="https://vite.dev" target="_blank" rel="noreferrer">
                <img
                  src="/vite.svg"
                  className="h-16 w-16 transition-transform duration-300 hover:-translate-y-1"
                  alt="Vite logo"
                />
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-semibold text-white">Verify the Rust bridge</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Call the default Tauri command from the React UI to confirm the frontend and
              backend are wired together.
            </p>

            <form
              className="mt-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                greet();
              }}
            >
              <label className="block text-sm font-medium text-slate-200" htmlFor="greet-input">
                Your name
              </label>
              <input
                id="greet-input"
                className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-slate-100 outline-none ring-0 transition focus:border-cyan-400"
                onChange={(e) => setName(e.currentTarget.value)}
                placeholder="Enter a name..."
              />
              <button
                className="inline-flex w-full items-center justify-center rounded-xl bg-cyan-400 px-4 py-3 font-medium text-slate-950 transition hover:bg-cyan-300"
                type="submit"
              >
                Send greeting
              </button>
            </form>

            <div className="mt-6 rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm text-cyan-100">
              {greetMsg || "Your greeting from Rust will appear here."}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
