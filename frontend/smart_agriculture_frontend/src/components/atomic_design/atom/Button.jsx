import React from 'react'

const Button = ({childeren, className= '', onClick, ...props}) => {
  return (
    <button className={className} {...props} onClick={onClick} >
        {childeren}
    </button>
  )
}

export default Button