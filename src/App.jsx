import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Categories from './components/Categories'
import Featured from './components/Featured'
import WhyUs from './components/WhyUs'
import Enquiry from './components/Enquiry'
import Footer from './components/Footer'
import GetQuote from './components/GetQuote'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Categories />
        <Featured />
        <WhyUs />
        <Enquiry />
      </main>
      <Footer />
      <GetQuote />
    </>
  )
}

export default App
