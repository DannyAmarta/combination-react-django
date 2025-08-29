import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import React from 'react'
import PassField from '../form/PassField'
import Button from '@mui/material/Button'

function RegisterPage() {
  return (
    <div>
        <Box className='FullPage'>
            <Box className='myFormRegister'>
              <Box className="myTitle">
                Register Account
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
              <Box className="myQuestion" marginTop='30px'>
                <PassField
                  label="re-Password again"
                />
              </Box>
              <Box className="myQuestion" marginTop='30px' marginBottom='60px'>
                <Button variant="contained" fullWidth>register account</Button>
              </Box>
                <a href="/">Already have an account?</a>
             
              
            </Box>
        </Box>
    </div>
  )
}

export default RegisterPage