import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import MyForm1 from './MyForm1'
import MyForm2 from './MyForm2'
import MyForm3 from './MyForm3'
import Person from './Person'
import BMICalculator from './BMICalculator'
import ValidatingForm from './ValidatingForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <MyForm1></MyForm1> */}
    {/* <MyForm2></MyForm2> */}
    {/* <MyForm3></MyForm3> */}
    {/* // <Person></Person> */}
    {/* <BMICalculator></BMICalculator> */}
    <ValidatingForm></ValidatingForm>
    </>
    
  )
}

export default App
