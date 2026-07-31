import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LoadingScreen } from '@/components/layout/LoadingScreen'
import { Navbar } from '@/components/layout/Navbar'
import { ScrollProgress } from '@/components/fx/ScrollProgress'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Skills } from '@/components/sections/Skills'
import { PortfolioSections } from '@/components/sections/PortfolioSections'
import { FollowMe } from '@/components/ui/FollowMe'
import { useLenis } from '@/hooks/useLenis'

export function App() {
  const [loaded, setLoaded] = useState(false)
  useLenis(loaded)
  return <><LoadingScreen onComplete={() => setLoaded(true)}/><AnimatePresence>{loaded && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .35 }}><ScrollProgress/><Navbar /><FollowMe/><main><Hero/><About/><Skills/><PortfolioSections/></main></motion.div>}</AnimatePresence></>
}
