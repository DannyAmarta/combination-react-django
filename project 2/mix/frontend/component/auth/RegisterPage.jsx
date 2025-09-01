import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import React from 'react'
import PassField from '../form/PassField'
import Button from '@mui/material/Button'
import { useFormik } from 'formik';
import AxiosInstance from '../AxiosInstance'
import Message from '../message compo/Message'
import { useState } from 'react'
import { useNavigate } from 'react-router'
 import * as Yup from 'yup';
function RegisterPage() {
  const navigate = useNavigate()
  const [msg, setMsg] = useState(false)
  const [realMsg, setRealMsg] = useState(false)
  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
      password2:''
    },
    validationSchema: Yup.object({
       password: Yup.string()
         .min(8, 'Must be 8 characters or more')
         .matches(/[a-z]/, 'Must contain at least one lowercase letter')
         .matches(/[A-Z]/, 'Must contain at least one uppercase letter')
         .matches(/[~`!@#$%^&*()_+{}|:"<>?/.,';\-=]/, 'Must contain at least one special letter')
         .required('Required'),
       password2: Yup.string()
        .required('Confirm Password is required')
        .oneOf([Yup.ref('password'), null], 'Passwords must match'),
       email: Yup.string()
        .email('Invalid email address')
        .required('Required'),
     }),
    onSubmit: (values) => {
      console.log('values', values)
      setMsg(true)
      AxiosInstance.post('register/', {
        email: values.email,
        password: values.password
      }).then((res)=>{
        console.log(res.data)
        {res.data.email === values.email? setRealMsg(true): setRealMsg(false)}
        setTimeout(()=>{
          {res.data.email === values.email? navigate('/'): navigate('register/')}
        },5000)
      })
    },
  });
  return (
    <div>
      
      <form onSubmit={formik.handleSubmit}>
        <Box className='FullPage'>
          {msg? 
            realMsg?
            <Message
              label='The account is registered! thankyou'
              background='GREEN'
            />
            :
            <Message
              label='The account is ALREADY registered! please use another email or reset the password.'
              background='RED'
            />
            :
            null
          }
            <Box className='myFormRegister'>
              <Box className="myTitle">
                Register Account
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
              <Box className="myQuestion" marginTop='30px'>
                <PassField
                  label="re-Password again"
                  name="password2"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.password2}
                  error={formik.touched.password2 && formik.errors.password2}
                  helperText={formik.touched.password2 && formik.errors.password2}
                />
              </Box>
              <Box className="myQuestion" marginTop='30px' marginBottom='20px'>
                <Button variant="contained" fullWidth type='submit'>register account</Button>
              </Box>
                <a href="/">Already have an account?</a>

              
            </Box>
        </Box>
      </form>
    </div>
  )
}

export default RegisterPage