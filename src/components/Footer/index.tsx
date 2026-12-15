import Link from 'next/link'
import ThemeSwitch from './ThemeSwitch'

export default function Footer() {
  return (
    <div className="mt-auto flex w-full justify-center border-t border-border">
      <footer className="flex w-full max-w-screen-sm flex-col p-6">
        <div className="flex justify-center gap-5 text-sm">
          <ThemeSwitch />
          <Link className="mt-px" href="/how-to-use">How to use</Link>
          <Link className="mt-px" href="/privacy-policy">Privacy policy</Link>
        </div>
        <p className="mt-2 text-center text-sm text-primary">
          Built by{' '}
          <Link className="text-link" href="mailto:hi@yeeway.dev" target="_blank">
            yeeway
          </Link>{' '}
          © Artist2Playlist for Spotify 2025
        </p>
      </footer>
    </div>
  )
}
