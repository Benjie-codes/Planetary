import {useRef} from 'react'
import Navbar from './layouts/Navbar'
import Header from './layouts/Header'
import About from './layouts/About'
import Visualize from './layouts/Visualize'
import Facts from './layouts/Facts'
import Form from './layouts/Form'
import Footer from './layouts/Footer'
import './App.css'

function App() {

  const visualizeRef = useRef(null)
  const contactRef = useRef(null)

  const handleScrollToVisualize = () => {
    visualizeRef.current?.scrollIntoView({behaviour:'smooth'});
  }
  const handleScrollToContact = () => {
    contactRef.current?.scrollIntoView({behaviour:'smooth'});
  }

  return (
    <>
      <Navbar />
      <Header 
      onExploreClick = {handleScrollToVisualize}
      onContactClick = {handleScrollToContact}/>
      <About />
      <Visualize sectionRef={visualizeRef} />
      <Facts />
      <Form sectionRef={contactRef} />
      <Footer />
    </>
  )
}

export default App
