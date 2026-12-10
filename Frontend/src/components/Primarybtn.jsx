import React from 'react'

const Primarybtn = ({title,event}) => {
  return (
   <button className="hero-btn" onClick={event}>{title} →</button>
  )
}

export default Primarybtn