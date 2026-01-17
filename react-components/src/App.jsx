import Header from './components/Header'
import './App.css'
import Footer from './components/Footer'
import Content from './components/Content'

function App() {
  let user = "karanraj";

  return (
    <>
      <Header user={user}/>
      <Content></Content>
      <Footer></Footer>
    </>
  )
}

export default App
