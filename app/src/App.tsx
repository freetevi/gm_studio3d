import { useCallback, useState } from 'react'
import Navbar, { MenuOverlay } from './components/Navbar'
import PrintStage from './components/PrintStage'
import Sections from './components/Sections'

export default function App() {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const toggle = useCallback(() => setOpen((v) => !v), [])

  return (
    <div id="topo" className="relative">
      <Navbar open={open} onToggle={toggle} onClose={close} />
      <MenuOverlay open={open} onClose={close} />
      <main>
        <PrintStage />
        <Sections />
      </main>
    </div>
  )
}
