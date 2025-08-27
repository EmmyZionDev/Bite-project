import Hero1 from './components/Hero1.jsx'
import Hero2 from './components/Hero2.jsx'
import Footer from './components/Footer.jsx'
import Navigation from './components/Navigation.jsx'

import { useState,useEffect } from 'react'

export const App = () => {
  const [Page , setPage] = useState({ name: "Home", category: null })

    useEffect(() => {
    window.scrollTo(0, 0)
  }, [Page])

  return (
    <div>
      {Page.name === "Home" && (
        <>
          <Hero1/> 
          <Hero2 setPage={setPage} />
          <Footer/>
        </>
      )}

      {Page.name === "Shop" && (
        <>
          <Navigation category={Page.category}/>
          
        </>
      )}
    </div>
  )
}

export default App
