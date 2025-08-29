import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import React from 'react'
import PassField from '../form/PassField'
import Button from '@mui/material/Button'

function LoginPage() {
  return (
    <div>
        <Box className='FullPage'>
            <Box className='myForm'>
              <Box className="myTitle">
                Login now!
              </Box>
              <Box className="myQuestion" marginTop='50px'>
                <TextField
                  fullWidth 
                  label="Email"
                />
              </Box>
              <Box className="myQuestion" marginTop='30px'>
                <PassField
                  label="Password"
                />
              </Box>
              <Box className="myQuestion"marginTop='30px' marginBottom='60px'>
                <Button variant="contained" fullWidth>login</Button>
              </Box>
                <a href="/anjing/">register account here</a>
             
              
            </Box>
        </Box>
    </div>
  )
}

export default LoginPage