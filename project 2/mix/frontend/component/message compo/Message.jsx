import React from 'react'
import Box from '@mui/material/Box'
function Message({label, background}) {
  return (
    
    <Box 
        sx={{
          width: '100%',
          backgroundColor: background,
          minHeight: '40px',        // allow enough height for text
          padding: '10px',          // prevent clipping
          display: 'flex',
          alignItems: 'center',     // vertically center text
          justifyContent: 'center', // horizontally center text
          color: 'white',
          fontWeight: 'bold',
          fontSize: '14px',
          position: 'fixed',        // stay on top of page
          top: '10px',
          left: 0,
          zIndex: 9999,             // make sure it’s above other elements
        }}
        >
            {label}
    </Box>
  
  )
}

export default Message