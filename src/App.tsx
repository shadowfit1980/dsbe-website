import { lazy, Suspense } from 'react'
import { LanguageProvider } from './context/LanguageContext'
import { SiteProvider } from './context/SiteContext'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Advantages, LegalTicker, MandateBand } from './components/Mandate'
import { Pillars } from './components/Pillars'
import { Programs } from './components/Programs'
import { SyriaMap } from './components/SyriaMap'
import { Grants } from './components/Grants'
import { Transparency } from './components/Transparency'
import { Updates } from './components/Updates'
import { Footer } from './components/Footer'
import { ScrollProgress } from './components/ui'

const FieldGallery = lazy(() => import('./components/FieldGallery').then((module) => ({ default: module.FieldGallery })))
const Feedback = lazy(() => import('./components/Feedback').then((module) => ({ default: module.Feedback })))
const EditorialStudio = lazy(() => import('./components/EditorialStudio').then((module) => ({ default: module.EditorialStudio })))

export default function App() {
  return (
    <LanguageProvider>
      <SiteProvider>
        <ScrollProgress />
        <Nav />
        <main id="main">
          <Hero />
          <LegalTicker />
          <Advantages />
          <MandateBand />
          <Pillars />
          <Programs />
          <Suspense fallback={<div className="min-h-[1000px] bg-obsidian" aria-hidden="true" />}>
            <FieldGallery />
          </Suspense>
          <SyriaMap />
          <Grants />
          <Transparency />
          <Updates />
          <Suspense fallback={<div className="min-h-[700px] bg-forest" aria-hidden="true" />}>
            <Feedback />
            <EditorialStudio />
          </Suspense>
        </main>
        <Footer />
      </SiteProvider>
    </LanguageProvider>
  )
}
