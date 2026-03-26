// NOTE: Do NOT add DuckFollower here — root src/app/layout.tsx already renders it for all routes.
// NOTE: Do NOT add <html>/<body>/fonts/Providers — root layout handles those too.
import Navbar from "@/components/navbar"

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main className="max-w-screen overflow-x-hidden px-4">{children}</main>
      <Navbar />
    </>
  )
}
