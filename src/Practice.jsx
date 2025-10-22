import React from 'react'

const Practice = () => {
  let array = ["monday","week","DAY","nigth","evenig"]
  
  return (
    <div>
      {array.filter((val)=>{
return val.toLowerCase().includes('a')
      }
        
      )}
    </div>
  )
}

export default Practice
