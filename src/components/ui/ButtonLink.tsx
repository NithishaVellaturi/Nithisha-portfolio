import type { AnchorHTMLAttributes } from 'react'

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'primary' | 'secondary' | 'ghost'
}

export function ButtonLink({
  children,
  className = '',
  variant = 'primary',
  ...props
}: ButtonLinkProps) {
  const variantClassName = {
    primary:
      'bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#1E40AF] text-white shadow-[0_16px_40px_rgba(37,99,235,0.35)] hover:-translate-y-0.5',
    secondary:
      'border border-[var(--border-strong)] bg-white/5 text-[var(--text-primary)] hover:-translate-y-0.5 hover:bg-white/10',
    ghost:
      'border border-transparent bg-transparent text-[var(--text-secondary)] hover:border-[var(--border)] hover:bg-white/5 hover:text-[var(--text-primary)]',
  }[variant]

  return (
    <a
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition duration-200 ${variantClassName} ${className}`.trim()}
      {...props}
    >
      {children}
    </a>
  )
}
