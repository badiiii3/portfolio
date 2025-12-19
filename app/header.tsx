'use client'
import { TextEffect } from '@/components/ui/text-effect'
import Link from 'next/link'

export function Header() {
  return (
    <header className="mb-8 flex items-center justify-between">
  <div>
    <Link href="/" className="font-medium text-black dark:text-white">
      Bejaoui Badii
    </Link>
    <TextEffect
      as="p"
      preset="fade"
      per="char"
      className="text-zinc-600 dark:text-zinc-500"
      delay={0.5}
    >
      Software Engineer
    </TextEffect>
  </div>

  {/* Download CV Button */}
  <a
    href="/Mohamed_Badii_CV.pdf"
    download="Mohamed_Badii_CV.pdf"
    className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
  >
    Download CV
  </a>
</header>

  )
}
