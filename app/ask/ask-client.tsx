'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'

type Turn = { role: 'user' | 'assistant'; content: string; error?: boolean }

const SUGGESTIONS = [
  'What are you working on right now?',
  'What did you build at Amazon?',
  'How does Warply work?',
  'Tell me about your NeurIPS paper.',
]

export default function AskClient() {
  const searchParams = useSearchParams()
  const [turns, setTurns] = useState<Turn[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const abortRef = useRef<AbortController | null>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const didRunInitial = useRef(false)
  const [lastQuestion, setLastQuestion] = useState('')

  const ask = useCallback(
    async (question: string) => {
      const q = question.trim()
      if (!q || busy) return

      setLastQuestion(q)
      // Drop failed exchanges (the question and its error) from both the view and the history
      const kept = turns.filter((t, i) => !t.error && !(t.role === 'user' && turns[i + 1]?.error))
      const history = [...kept, { role: 'user' as const, content: q }]
      setTurns([...kept, { role: 'user', content: q }, { role: 'assistant', content: '' }])
      setInput('')
      setBusy(true)

      const controller = new AbortController()
      abortRef.current = controller

      const setAnswer = (content: string, error = false) =>
        setTurns(prev => [...prev.slice(0, -1), { role: 'assistant', content, error }])

      try {
        const res = await fetch('/api/ask', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: history.map(({ role, content }) => ({ role, content })) }),
          signal: controller.signal,
        })

        if (!res.ok || !res.body) {
          let msg = 'Something went wrong. Try again in a moment.'
          try {
            const data = (await res.json()) as { error?: string }
            if (data?.error) msg = data.error
          } catch {
            /* not JSON */
          }
          setAnswer(msg, true)
          return
        }

        const reader = res.body.getReader()
        const decoder = new TextDecoder()
        let text = ''
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          text += decoder.decode(value, { stream: true })
          setAnswer(text)
        }
        if (!text.trim()) setAnswer('No answer came back. Try rephrasing the question.', true)
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          setTurns(prev => {
            const last = prev[prev.length - 1]
            if (last?.role === 'assistant' && !last.content) {
              return [...prev.slice(0, -1), { role: 'assistant', content: 'Stopped.', error: true }]
            }
            return prev
          })
          return
        }
        setAnswer("Couldn't reach the server. Check your connection and try again.", true)
      } finally {
        setBusy(false)
        abortRef.current = null
      }
    },
    [busy, turns]
  )

  // Deep link from the home page box: /ask?q=...
  // Lets the little figure on the header line think harder while an answer streams.
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('ask:busy', { detail: busy }))
  }, [busy])

  useEffect(() => {
    const q = searchParams.get('q')
    if (q && !didRunInitial.current) {
      didRunInitial.current = true
      // Drop ?q= so a refresh doesn't re-ask the question
      window.history.replaceState(null, '', '/ask')
      ask(q)
    }
  }, [searchParams, ask])

  const stop = () => abortRef.current?.abort()

  // ask() drops the failed exchange before re-asking, so retrying is just asking again
  const retry = () => ask(lastQuestion)

  const reset = () => {
    abortRef.current?.abort()
    setTurns([])
    setBusy(false)
    inputRef.current?.focus()
  }

  return (
    <div className="mt-8">
      {turns.length === 0 ? (
        <ul className="flex flex-wrap gap-x-3 gap-y-2 font-mono text-[12.5px]">
          {SUGGESTIONS.map(s => (
            <li key={s}>
              <button
                type="button"
                onClick={() => ask(s)}
                className="text-left text-muted hover:text-ink transition-colors cursor-pointer"
              >
                <span>[</span>
                <span className="text-ink underline decoration-1 underline-offset-[0.18em] decoration-accent/70">{s}</span>
                <span>]</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <ol className="space-y-6" aria-live="polite" aria-busy={busy}>
          {turns.map((t, i) =>
            t.role === 'user' ? (
              <li key={i} className="flex gap-2.5 font-medium">
                <span aria-hidden="true" className="font-mono text-accent select-none">
                  ›
                </span>
                <span className="min-w-0">
                  <span className="sr-only">You asked: </span>
                  {t.content}
                </span>
              </li>
            ) : (
              <li
                key={i}
                className={`whitespace-pre-wrap ${t.error ? 'text-muted italic' : 'text-ink/90'}`}
              >
                {t.content || <span className="font-mono text-[13px] text-muted not-italic">thinking…</span>}
                {t.error && i === turns.length - 1 && lastQuestion && (
                  <>
                    {' '}
                    <button
                      type="button"
                      onClick={retry}
                      className="font-mono text-[12.5px] not-italic text-link hover:text-link-hover cursor-pointer"
                    >
                      try again
                    </button>
                  </>
                )}
              </li>
            )
          )}
        </ol>
      )}

      <form
        className="mt-8 flex items-end gap-3 border-b border-rule focus-within:border-muted transition-colors"
        onSubmit={e => {
          e.preventDefault()
          ask(input)
        }}
      >
        <label htmlFor="ask-input" className="sr-only">
          Your question
        </label>
        <textarea
          id="ask-input"
          ref={inputRef}
          rows={1}
          value={input}
          maxLength={2000}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Escape' && busy) {
              e.preventDefault()
              stop()
              return
            }
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              ask(input)
            }
          }}
          aria-describedby="ask-hint"
          placeholder={turns.length ? 'Ask a follow-up…' : 'Ask me something…'}
          className="flex-1 min-w-0 resize-none bg-transparent py-2 outline-none placeholder:text-muted [field-sizing:content] max-h-40"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          className="shrink-0 pb-2.5 font-mono text-[13px] text-link disabled:text-muted disabled:cursor-default cursor-pointer"
        >
          {busy ? '…' : 'ask ↵'}
        </button>
      </form>

      <div className="mt-3 flex items-baseline justify-between gap-4 font-mono text-[12px] text-muted">
        <p id="ask-hint">
          {busy ? 'Answering… press Esc to stop' : 'Enter to send · Shift+Enter for a new line'}
        </p>
        {busy ? (
          <button type="button" onClick={stop} className="hover:text-ink transition-colors cursor-pointer">
            stop
          </button>
        ) : (
          turns.length > 0 && (
            <button type="button" onClick={reset} className="hover:text-ink transition-colors cursor-pointer">
              clear
            </button>
          )
        )}
      </div>
    </div>
  )
}
