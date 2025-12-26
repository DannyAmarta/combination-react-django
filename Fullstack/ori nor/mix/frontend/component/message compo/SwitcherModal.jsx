import React from 'react'
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';FormControlLabel

function SwitcherModal({value, onChange}) {
  return (
    <div>
        <FormControlLabel
          control={<Switch checked={value} onChange={onChange}/>}
          label={value? "Public":"Private"} 
        />
    </div>
  )
}

export default SwitcherModal