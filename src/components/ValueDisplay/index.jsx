import React, { useRef, useEffect, useState } from 'react'

function ValueDisplay({ value }) {
  const prevValueRef = useRef('')
  const [prevValue, setPrevValue] = useState('')

  useEffect(() => {
    setPrevValue(prevValueRef.current)
    prevValueRef.current = value
  }, [value])

  return (
    <div className="valueDisplay">
      <p>Current Value: {value}</p>
      <p>Previous Value: {prevValue}</p>
    </div>
  )
}

export default ValueDisplay
