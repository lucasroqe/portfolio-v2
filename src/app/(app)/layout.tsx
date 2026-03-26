import Navbar from "@/components/navbar"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main className="max-w-screen overflow-x-hidden px-4">{children}</main>
      <Navbar />
    </>
  )
}
