import React from 'react'

function Textfield({label}) {
  return (
    <div>
        <TextField 
            id="filled-basic" 
            label={label} 
            variant="filled" 
            
        />
    </div>
  )
}

export default Textfield