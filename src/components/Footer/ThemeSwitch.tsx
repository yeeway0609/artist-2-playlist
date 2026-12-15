'use client'

import { MoonIcon, SunIcon } from 'lucide-react'
import { useTheme } from 'next-themes'

export default function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      type="button"
      aria-label="Switch theme"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="inline-flex h-6 w-11 shrink-0 items-center rounded-full border-2 border-transparent bg-input transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:bg-primary"
    >
      {/* EXPLAIN: 位置與 icon 都用 dark: 變體驅動，不讀 React state——
          next-themes 在 server 端不知道主題，綁 state 會 hydration 不一致而閃爍 */}
      <span className="pointer-events-none flex size-5 translate-x-0 items-center justify-center rounded-full bg-background shadow-lg ring-0 transition-transform dark:translate-x-5">
        <SunIcon className="size-3 dark:hidden" />
        <MoonIcon className="hidden size-3 dark:block" />
      </span>
    </button>
  )
}
