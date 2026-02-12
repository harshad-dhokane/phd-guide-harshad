import { useState } from 'react'
import Navbar from './components/Navbar'
import IndiaPhdGuide from './india_phd_guide'
import PhdApplicationGuide from './phd_application_guide'
import PhdAssessment from './phd_assessment'
import './styles/theme.css'
import './styles/layout.css'
import './styles/components.css'
import './styles/navbar.css'
import './App.css'

export default function App() {
  const [currentPage, setCurrentPage] = useState('india')

  return (
    <div className="app-layout">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main className="main-layout">
        {currentPage === 'india' && <IndiaPhdGuide />}
        {currentPage === 'global' && <PhdApplicationGuide />}
        {currentPage === 'assessment' && <PhdAssessment />}
      </main>
    </div>
  )
}
