import React from 'react'
import { useState } from 'react'

const App = () => {
  const [title, setTitel] = useState("");


  const handleSubmit = (event) => {
    event.preventDefault()
    console.log("form submitted... by", title)
    setTitel("");
  }
  
  const handleInput = (event) => {
    setTitel(event.target.value)
    
  }
  return (
    <div className='main'>
      <form onSubmit={handleSubmit}>
        <input value={title} onChange={handleInput} type="text" placeholder='enter your name' />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App