import React from 'react'
import Box from '@mui/material/Box'
function Message({label, background}) {
  return (
    
    <Box 
        sx={{
            width:'80%',
            backgroundColor:{background},
            height:'30px',
            position:'absolute',
            top:'10px',
            display:'flex'
        }}
        fullWidth
        >
            {label}
    </Box>
  
  )
}

export default Message