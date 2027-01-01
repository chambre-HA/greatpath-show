import Link from 'next/link'

/** The header every gpgb.app site shares: the 大道大商 logo opens gpgb.app in a new tab, the name goes to this site's home.
 *  Same layout as gpgb-ui's SiteHeader, in this site's own colours. */
export default function SiteHeader() {
  return (
    <header className="relative z-20 border-b border-zinc-800">
      <div className="mx-auto flex min-h-[72px] w-full max-w-6xl items-center gap-4 px-4 sm:px-6">
        <a href="https://gpgb.app" target="_blank" rel="noopener" aria-label="大道大商 · 所有应用（在新标签页打开）" className="flex min-h-11 shrink-0 items-center transition-opacity hover:opacity-70">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo/daoshang-horizontal-mark-dark.png" alt="大道大商" className="h-6 w-auto opacity-85 brightness-0 invert" />
        </a>
        <span aria-hidden className="h-5 w-px shrink-0 bg-zinc-600" />
        <Link href="/" aria-label="共修平台 首页" className="flex min-h-11 min-w-0 items-center transition-opacity hover:opacity-70">
          <span className="truncate text-lg font-editorial text-zinc-100">共修平台</span>
        </Link>
      </div>
    </header>
  )
}
