import React from 'react'

function Textfield({label, value, onChange, onBlur, name, error, helperText}) {
  return (
    <div>
        <TextField 
          id="filled-basic" 
          label={label} 
          variant="filled" 
          name={name}
          onBlur={onBlur}
          onChange={onChange}
          value={value}
          error={!!error}
          helperText={helperText}
        />
    </div>
  )
}

export default Textfield