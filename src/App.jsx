import './App.css'
import React, { useState } from 'react'
import ValueDisplay from './components/ValueDisplay'

function App() {
  const [value, setValue] = useState('')

  const handleChange = (e) => {
    setValue(e.target.value)
  }

  return (
    <div className="App">
      <h1>Current and Previous Value</h1>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Some..."
      />
      <ValueDisplay value={value} />
    </div>
  )
}

export default App
