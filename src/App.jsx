import './App.css';
import Header from './components/Header'
import Main from './components/Main';
import About from './components/About';
import Product from './components/Product'
import Partners from './components/Partners'
import Footer from './components/Footer'


function App() {

  return (
    <div className='container'>
      <Header/>
      <Main />
      <About />
      <Product />
      <Partners />
      <Footer />
    </div>
  )
}

export default App