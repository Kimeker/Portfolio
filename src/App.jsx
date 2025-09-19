import Navbar from './components/Navbar'
import About from './sections/About'
import Cards from './sections/Cards'
import Contact from './sections/Contact'
import Experience from './sections/Experience'
import Footer from './sections/Footer'
import Hero from './sections/Hero'
import ShowcaseSection from './sections/ShowcaseSection'

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <ShowcaseSection />
      <Cards />
      <Experience />
      <About />
      <Contact />
      <Footer />
    </>
  )
}

export default App