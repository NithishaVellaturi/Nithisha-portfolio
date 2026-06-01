import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="glass-panel-strong max-w-xl rounded-[2rem] p-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.34em] text-sky-300/80">
          404
        </p>
        <h1 className="headline-font mt-4 text-4xl font-bold text-[var(--text-primary)]">
          This page drifted off the portfolio path.
        </h1>
        <p className="mt-4 text-base leading-8 text-[var(--text-secondary)]">
          The route you opened does not exist in this portfolio build. Head back to the
          homepage to continue exploring.
        </p>
        <div className="mt-8 flex justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#1E40AF] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(37,99,235,0.35)] transition hover:-translate-y-0.5"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  )
}
