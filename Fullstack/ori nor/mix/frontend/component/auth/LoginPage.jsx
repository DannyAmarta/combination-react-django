import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import React from 'react'
import PassField from '../form/PassField'
import Button from '@mui/material/Button'
import { useFormik } from 'formik';
import AxiosInstance from '../AxiosInstance'
import Message from '../message compo/Message'
import { useState } from 'react'
import { useNavigate } from 'react-router'
 import * as Yup from 'yup';


function LoginPage() {
  const navigate = useNavigate()
  const [msg, setMsg] = useState(false)
  const [realMsg, setRealMsg] = useState(false)
  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema : Yup.object({
       password: Yup.string()
         .min(8, 'Must be 8 characters or more')
         .matches(/[a-z]/, 'Must contain at least one lowercase letter')
         .matches(/[A-Z]/, 'Must contain at least one uppercase letter')
         .matches(/[~`!@#$%^&*()_+{}|:"<>?/.,';\-=]/, 'Must contain at least one special letter')
         .required('Required'),
       email: Yup.string().email('Invalid email address').required('Required'),
     }),
    onSubmit: (values) => {
      console.log('values', values)
      setMsg(true)
      AxiosInstance.post('login/', {
        email: values.email,
        password: values.password
      })
      .then((res)=>{
        console.log('token', res.data)
        localStorage.setItem('Bearer', res.data.Bearer)
        localStorage.setItem('email', res.data.email)
        // AxiosInstance.post('verify-token/',{
        //   token: res.data.token
        // })
        // .then((result)=>{
            // {result.status === 200? setRealMsg(true): setRealMsg(false)}
            setRealMsg(true)
            // console.log('result', result)
            setTimeout(()=>{
              navigate('settings/')
            },5000)
        }
      )
      .catch((err) => {
        console.error('Login error', err.response || err);
        setRealMsg(false);
      });
      
      // })

    },
  });


  return (
    <div>
      
      <form onSubmit={formik.handleSubmit}>
        <Box className='FullPage'>
          {msg? 
            realMsg?
            <Message
              label='Login successfully! thankyou'
              background='GREEN'
            />
            :
            <Message
              label='Email or password is wrong, try again!, or create new account'
              background='RED'
            />
            :
            null
          }

            <Box className='myForm'>
              <Box className="myTitle">
                Login now!
              </Box>
              <Box className="myQuestion" marginTop='50px'>
                <TextField
                  fullWidth 
                  label="Email"
                  name="email"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.email}
                  error={formik.touched.email && formik.errors.email}
                  helperText={formik.touched.email&& formik.errors.email}
                />
              </Box>
              <Box className="myQuestion" marginTop='30px'>
                <PassField
                  label="Password"
                  name="password"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.password}
                  error={formik.touched.password && formik.errors.password}
                  helperText={formik.touched.password && formik.errors.password}
                />
              </Box>
              
              <Box className="myQuestion" marginTop='30px' marginBottom='20px'>
                <Button variant="contained" fullWidth type='submit'>Login</Button>
              </Box>
                <Box>
                  <a href="register/">Register account here.</a>
                </Box>
                <Box>
                  <a href="reset-request/">Forgot password?</a>
                </Box>
            </Box>
            
        </Box>
      </form>
    </div>
  )
}

export default LoginPage