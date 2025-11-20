import { ReactNode } from 'react'
import Header from './Header'
import Footer from './Footer'
import SoundEffectOverlay from './SoundEffectOverlay'
import BackgroundEffects from './BackgroundEffects'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <BackgroundEffects />
      <SoundEffectOverlay />
      <Header />
      <main className="relative z-10">{children}</main>
      <Footer />
    </div>
  )
}

