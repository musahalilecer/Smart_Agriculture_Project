import React from 'react'

const Label = ({childeren, className= '', ...props}) => {
  return (
    <label htmlFor="" childeren={childeren} className={className} {...props} ></label>
  )
}

export default Label