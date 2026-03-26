import dynamic from "next/dynamic"

import { SiteFooter } from "@/components/site-footer"

import Navbar from "@/components/navbar"

const ScrollToTop = dynamic(() =>
  import("@/components/scroll-to-top").then((mod) => mod.ScrollToTop)
)

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="sticky top-0 z-50 max-w-screen overflow-x-hidden bg-background px-2 pt-2">
        <div className="screen-line-before screen-line-after mx-auto flex h-12 border-x border-edge px-2 md:max-w-3xl" />
      </header>
      <main className="max-w-screen overflow-x-hidden px-2">{children}</main>
      <Navbar />
      <SiteFooter />
      <ScrollToTop />
    </>
  )
}
