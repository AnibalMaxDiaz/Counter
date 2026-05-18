import React from 'react'
import '../Button.css'


const Button = ({ text, isClickButton, onClick }) => {
  return (
    <div>
      <button type="button" className= {isClickButton ? 'btn btn-primary' : 'btn btn-danger'} 
      onClick={onClick}>
        {text}
      </button>
    </div>
  )
}

export default Button
