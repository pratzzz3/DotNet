import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import WelcomeMessage, {Welcome2React} from './WelcomeMessage'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h3>My react app</h3>
    <p>my first react app</p>
    <WelcomeMessage myname="React App Developement"></WelcomeMessage> 
    <Welcome2React></Welcome2React>
    </>
      
       
  )
}

export default App
