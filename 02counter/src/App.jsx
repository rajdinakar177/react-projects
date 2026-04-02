import { useState } from 'react'

import './App.css'

function App() {

  const [counter, setCounter] = useState(0)
  const addValue = () => {
    setCounter(counter + 1)
    // setCounter(counter + 1)
    // setCounter(counter + 1)

  }
  // const addValue = () => {
  //   setCounter((prevCounter) => prevCounter + 1)
  //   setCounter((prevCounter) => prevCounter + 1)

  // }
  const removeValue = () => {
    setCounter(counter - 1)
  }
  return (
    <>
      <h1>Hello</h1>
      <h2>Counter Value: {counter} </h2>
      <button onClick={addValue}>Add Value</button> {" "}
      <button onClick={removeValue}>remove value</button>
      <p>
        footer : {counter}
      </p>
    </>
  )
}

export default App
