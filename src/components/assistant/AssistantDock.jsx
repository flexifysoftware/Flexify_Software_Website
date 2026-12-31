import { useEffect, useState } from 'react'
import CloseButton from '@/components/ui/CloseButton'
import Icon from '@/components/ui/Icon'
import { cn } from '@/utils/cn'
import AiChat from './AiChat'
import SupportOptions from './SupportOptions'

const MODES = {
  ai: { title: 'Flexify AI Assistant', icon: 'auto_awesome', tab: 'AI Assistant' },
  support: { title: 'Flexify Support', icon: 'support_agent', tab: 'Support' },
}

/** Floating "AI Assist" + "Support" buttons (bottom-right) and their pop-up panel. */
export default function AssistantDock() {
  const [isOpen, setIsOpen] = useState(false)
  const [mode, setMode] = useState('ai')

  // Clicking the button of the open mode closes the panel; otherwise it opens that mode.
  const toggle = (nextMode) => {
    if (isOpen && mode === nextMode) {
      setIsOpen(false)
    } else {
      setMode(nextMode)
      setIsOpen(true)
    }
  }

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event) => event.key === 'Escape' && setIsOpen(false)
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {/* The panel stays mounted (just hidden) so the chat keeps its messages. */}
      <div
        id="assistant-panel"
        role="dialog"
        aria-modal="false"
        aria-labelledby="assistant-panel-title"
        className={cn(
          'assistant-panel animate-surface-enter w-[340px] max-w-[calc(100vw-2rem)] rounded-lg bg-surface-container-low/95 backdrop-blur-md border border-outline-variant shadow-2xl overflow-hidden',
          !isOpen && 'hidden',
        )}
      >
        {/* Header */}
        <div className="p-4 border-b border-outline-variant/60 flex items-center justify-between gap-3 bg-surface-container">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container inline-flex items-center justify-center shrink-0">
              <Icon name={MODES[mode].icon} className="text-title-md" />
            </span>
            <div>
              <h3 id="assistant-panel-title" className="font-headline text-title-md text-on-surface leading-tight">
                {MODES[mode].title}
              </h3>
              <span className="font-label text-label-sm text-tertiary">Interactive Preview</span>
            </div>
          </div>
          <CloseButton label="Close assistant panel" size="sm" onClick={() => setIsOpen(false)} />
        </div>

        {/* Mode tabs */}
        <div
          className="grid grid-cols-2 gap-1 p-1.5 bg-surface-container-lowest border-b border-outline-variant/60"
          role="tablist"
        >
          {Object.entries(MODES).map(([key, item]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={mode === key}
              onClick={() => setMode(key)}
              className={cn(
                'px-3 py-1.5 rounded-sm text-label-md transition-colors',
                mode === key
                  ? 'bg-primary-container text-on-primary-container'
                  : 'text-on-surface-variant hover:text-on-surface',
              )}
            >
              {item.tab}
            </button>
          ))}
        </div>

        <div className={mode === 'ai' ? undefined : 'hidden'}>
          <AiChat />
        </div>
        {mode === 'support' && <SupportOptions />}
      </div>

      {/* Floating buttons */}
      <div className="flex flex-col items-end gap-3">
        <button
          type="button"
          onClick={() => toggle('support')}
          aria-label="Open Support Pop-up"
          aria-expanded={isOpen && mode === 'support'}
          aria-controls="assistant-panel"
          className="fab-float-delay group inline-flex items-center gap-2.5 pl-3.5 pr-4 py-2.5 rounded-full bg-surface-container-high/95 backdrop-blur-md border border-outline-variant hover:border-tertiary shadow-lg text-on-surface transition-all"
        >
          <Icon
            name="support_agent"
            className="text-title-lg text-tertiary group-hover:scale-110 transition-transform"
          />
          <span className="font-label text-label-md">Support</span>
        </button>

        <button
          type="button"
          onClick={() => toggle('ai')}
          aria-label="Open AI Assistance Pop-up"
          aria-expanded={isOpen && mode === 'ai'}
          aria-controls="assistant-panel"
          className="fab-float fab-pulse group inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary shadow-xl border border-tertiary/40 transition-all"
        >
          <Icon name="auto_awesome" className="text-title-lg group-hover:rotate-12 transition-transform" />
          <span className="font-label text-label-lg">AI Assist</span>
        </button>
      </div>
    </div>
  )
}
