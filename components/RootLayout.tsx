import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'

export function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#f8f7f4] text-[#171717]">
      <SiteHeader />
      <main className="flex-auto">{children}</main>
      <SiteFooter />
    </div>
  )
}
