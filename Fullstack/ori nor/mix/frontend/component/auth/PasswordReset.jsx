import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { Link, useNavigate, useParams } from 'react-router';
import { useForm } from "react-hook-form"
import Message from '../message compo/Message';
import PasswordField from '../form/PasswordFieldForReset';
import AxiosInstance from '../AxiosInstance';

function PasswordReset() {
    const myParam = useParams()
    const myID = myParam.id

    console.log('myID', myID)
    const navigate = useNavigate()
    const [show, setShow] = useState(false)
    const [backendError, setBackendError] = useState('')
    const {control, handleSubmit} = useForm()

    const [benar, setBenar] = useState(false)
    const submission = (data) => {
        console.log(data)
        setShow(true)
        AxiosInstance.post('password-reset/confirm/', {
            password: data.password,
            token: myID
        })
        .then(()=>{
            setBenar(true)
            setTimeout(()=>{
                navigate('/')
            },5000)
        })
        .catch (err =>{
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
            <Message label="Successfully submitted, returning to login page.." background="GREEN"/>
            :
            <Message label={backendError} background="RED"/>
        :
        null}
        <Box className="FullPage">
            <Box className="myForm">
                <Box className="myQuestion" sx={{marginTop:'50px', marginBottom:'50px'}}>
                    <Box className="myTitle">Reset password form</Box>
                </Box>
                <Box className="myQuestion">
                    <PasswordField
                        label="New Password"
                        control={control}
                        name="password"
                    />
                </Box>
                <Box className="myQuestion" sx={{marginTop:'30px'}}>
                    <PasswordField
                        label="Re-enter password"
                        control={control}
                        name="password2"
                    />
                </Box>

                <Box className="myQuestion" sx={{marginTop:'30px'}}>
                    <Button type="submit" variant="contained" fullWidth color='error'>I AM 100% SURE</Button>
                </Box>
                

                <Box className="myQuestion" marginTop='30px'>
                    <Link to="register/"> Create account? click here! </Link>
                </Box>
                <Box className="myQuestion" marginTop='10px'>
                    <Link to="/"> Login page </Link>
                </Box>
                    
            </Box>
        </Box>
    </form>
   
  )
}

export default PasswordReset