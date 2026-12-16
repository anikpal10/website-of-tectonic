'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, CheckCircle2, Lock, X } from 'lucide-react'
import { TectonicMark } from './TectonicMark'

type AuthStudioModalProps = {
  mode: 'signin' | 'studio' | null
  onClose: () => void
  onJumpToLaunchpad: () => void
}

export function AuthStudioModal({
  mode,
  onClose,
  onJumpToLaunchpad,
}: AuthStudioModalProps) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!mode) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mode, onClose])

  if (!mode) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-studio-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
          <TectonicMark size="sm" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg border border-[#E2E8F0] p-1.5 text-slate-500 hover:text-[#0B1120]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h3
          id="auth-studio-modal-title"
          className="mt-5 font-serif text-3xl text-[#0B1120]"
        >
          {mode === 'signin' ? 'Sign in to Tectonic Studio' : 'Open Agent Builder Studio'}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
          Enter your work email for cloud studio sync, or jump straight into the interactive
          Architect launchpad below.
        </p>

        {submitted ? (
          <div className="mt-5 rounded-xl border border-[#10B981]/30 bg-emerald-50 p-4 text-xs text-emerald-800">
            <div className="flex items-center gap-2 font-bold">
              <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
              <span>Workspace link prepared for {email}</span>
            </div>
            <p className="mt-1 text-emerald-700">
              Preview sessions run live in this browser showcase with full 3D Office telemetry.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (email.trim()) setSubmitted(true)
            }}
            className="mt-5 space-y-3"
          >
            <div className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 focus-within:border-[#06B6D4]">
              <Lock className="h-4 w-4 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="architect@company.com"
                className="w-full bg-transparent text-xs text-[#0B1120] placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#0B1120] py-2.5 font-mono text-xs font-bold text-white transition-colors hover:bg-[#06B6D4] hover:text-[#0B1120]"
            >
              Continue with Work Email
            </button>
          </form>
        )}

        <div className="mt-4 border-t border-[#E2E8F0] pt-4">
          <button
            type="button"
            onClick={() => {
              onClose()
              onJumpToLaunchpad()
            }}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#06B6D4]/40 bg-[#ECFEFF] py-2.5 font-mono text-xs font-bold text-[#0891B2] transition-colors hover:bg-[#06B6D4] hover:text-[#0B1120]"
          >
            <span>Jump to Interactive Studio Launchpad</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
