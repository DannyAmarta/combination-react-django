import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { Link, useNavigate } from 'react-router';
import { useForm } from "react-hook-form"
import BasicTextFields from '../form/BasicTextFields';
import Message from '../message compo/Message';
import AxiosInstance from '../AxiosInstance';
function ResetRequest() {

    const [show, setShow] = useState(false)
    const [benar, setBenar] = useState(false)
    const {control, handleSubmit} = useForm()
    const [backendError, setBackendError] = useState('')
    const submission = (data) => {
        setShow(true)
        console.log(data)
        AxiosInstance.post('password-reset/', {
            email: data.email,
        })
        .then(()=>{
            setBenar(true)
        })
        .catch(err => {
            if (err.response && err.response.data) {
                // backend returned 400 with JSON
                console.log(err.response.data);
                
                // example: err.response.data = { password: ["The password is too similar to the email."] }
                const backendMsg = err.response.data.password
                ? err.response.data.password.join(" ")
                : "Something went wrong";
                
                // show error message in your component
                setBackendError(backendMsg);
                setBenar(false)
                console.log('backendError', backendMsg)
            }
        })
    }
  return (

    <form onSubmit={handleSubmit(submission)}>
        {show? 
            benar?
            <Message label="Successfully submitted, CHECK YOUR EMAIL!" background="GREEN"/>
            :
            <Message label={backendError} background="RED"/>
        :
        null}
        <Box className="FullPage">
            <Box className="myResetForm">
                <Box className="myQuestion" sx={{marginTop:'50px', marginBottom:'40px'}}>
                    <Box className="myTitle">Are you sure you want to reset password?</Box>
                </Box>
                <Box className="myQuestion" sx={{marginTop:'40px'}}>
                    <BasicTextFields
                        label="Email"
                        control={control}
                        name="email"
                    />
                </Box>

                <Box className="myQuestion" sx={{marginTop:'20px'}}>
                    <Button type="submit" variant="contained" fullWidth color='error'>I AM 100% SURE</Button>
                </Box>
                

                <Box className="myQuestion" sx={{marginTop:'10px'}}>
                    <Link to="/register/"> Create account? click here! </Link>
                </Box>
                <Box className="myQuestion">
                    <Link to="/"> Login page </Link>
                </Box>
                    
            </Box>
        </Box>
    </form>
   
  )
}

export default ResetRequest