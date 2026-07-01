function App() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <section className="mx-auto flex max-w-2xl flex-col items-center rounded-3xl border border-white/10 bg-white/10 p-10 text-center shadow-2xl shadow-cyan-500/10 backdrop-blur">
        <span className="mb-4 rounded-full bg-cyan-400/10 px-4 py-1 text-sm font-medium text-cyan-300">
          Tailwind CSS v4 + Vite
        </span>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Tailwind is ready
        </h1>
        <p className="mt-4 text-lg text-slate-300">
          This component uses Tailwind utility classes from{' '}
          <code className="rounded bg-slate-900 px-2 py-1 text-cyan-200">
            src/App.jsx
          </code>
          .
        </p>
      </section>
    </main>
  )
}

export default App
