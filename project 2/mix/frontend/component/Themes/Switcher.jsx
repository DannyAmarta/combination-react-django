import React from 'react'
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';FormControlLabel

function Switcher({value, handleChange}) {
  return (
    <div>
        <FormControlLabel
          control={<Switch checked={value} onChange={handleChange}/>}
          label={value? "darkMode":"lightMode"} 
        />
    </div>
  )
}

export default Switcher