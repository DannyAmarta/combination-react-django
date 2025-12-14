import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import { useFormik } from 'formik';
import AxiosInstance from '../AxiosInstance'
import Message from '../message compo/Message'
import { useState } from 'react'
import { useNavigate } from 'react-router'
 import * as Yup from 'yup';
import CalenderField from '../form/CalenderField';
import dayjs from 'dayjs';
import { useEffect } from 'react';
import SelectField from '../form/SelectFieldCalendar';
import SwitcherModal from './SwitcherModal';
const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

export default function MyModal({modal, setModal, clicked}) {
  // close modal
  const handleClose = ()=>{
    setModal(false)
  }
  const [show, setShow] = useState(false)
  const [backendError, setBackendError] = useState('')
  const [benar, setBenar] = useState(false)

  const [start, setStart] = useState(null);
  const [end, setEnd] = useState(null);
  
  const [switcher, setSwitcher] = useState(false)
  const handleSwitcher = () =>{
    setSwitcher(!switcher)
  }
  const formik = useFormik({
    initialValues: {
      title: '',
      status: '',
      description: '',
    },
    onSubmit: (values) => {
      const formatted_start = dayjs(start).format("YYYY-MM-DD")
      const formatted_end = dayjs(end).format("YYYY-MM-DD")

      console.log('values', values)
      console.log('formatted_start', formatted_start)
      console.log('formatted_end', formatted_end)

      setShow(true)
      if(formatted_end <= formatted_start){
        setBenar(false)
        setBackendError('The date format must be logically right!')
        setTimeout(()=>{
          setShow(false)
        },5000)
      }
      else{
        const email = localStorage.getItem('email')
        switcher?
          AxiosInstance.post('calendar/', {
            title: values.title,
            start: formatted_start,
            end: formatted_end,
            status: values.status,
            description: values.description,
            email: email,
          })
          .then((res)=>{
            console.log('submitted private date', res.data)
            setBenar(true)
            setTimeout(()=>{
              window.location.reload()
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
              setTimeout(()=>{
                setShow(false)
              },5000)
            }
          })
          :
          AxiosInstance.post('calendar/', {
            title: values.title,
            start: formatted_start,
            end: formatted_end,
            status: values.status,
            description: values.description,
          })
          .then((res)=>{
            console.log('submitted public date', res.data)
            setBenar(true)
            setTimeout(()=>{
              window.location.reload()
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
              setTimeout(()=>{
                setShow(false)
              },5000)
            }
          })
      }
    }
  });


  return (
    
    <div>
      {show? 
        benar?
          <Message label="Successfully submitted, CHECK YOUR EMAIL!" background="GREEN"/>
          :
          <Message label={backendError} background="RED"/>
        :
      null}
      <Modal
        open={modal}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <form onSubmit={formik.handleSubmit}>
            <Typography id="modal-modal-title" variant="h6" component="h2">
              You clicked on {clicked}
            </Typography>
            <Box className="myModalForm" marginTop='20px'>
              <TextField
                  fullWidth 
                  label="Title"
                  name="title"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.title}
              />
            </Box>
            <Box className="myModalForm" marginTop='20px'>
              <CalenderField
                  label="Start date"
                  setValue={setStart}
                  value={start}
                  base={clicked}
                  />
            </Box>
            <Box className="myModalForm" marginTop='20px'>
              <CalenderField
                  label="End date"
                  setValue={setEnd}
                  value={end}
                  base={clicked}
              />
            </Box>
            <Box className="myModalForm" marginTop='20px'>
              <SelectField
                  fullWidth 
                  label="status"
                  name="status"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.status}
              />
            </Box>
            <Box className="myModalForm" marginTop='20px'>
              <TextField
                  fullWidth 
                  label="Description (max: 100 words)"
                  name="description"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.description}
              />
            </Box>
            <Box className="myModalForm" marginTop='30px' marginBottom='20px'>
              <Button variant="contained" fullWidth type='submit'>New Appointment</Button>
            </Box>

            <Box className="myModalForm" marginLeft='200px'>
              <SwitcherModal
                value={switcher}
                onChange={handleSwitcher}
              />
            </Box>
          </form>
        </Box>
      </Modal>
    </div>
  );
}