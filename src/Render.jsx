import React, { useState } from 'react'

function Render() {
let message
const[coin, setCoin]=useState(false)

coin?message="Head":message="Tail"
function flipfun(){
    setCoin(!coin)
}
  return (
    <div>
      {message}
      <button onClick={flipfun}>Flip</button>
    </div>
  )
}

export default Render
