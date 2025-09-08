import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import { useNavigate } from 'react-router'
import { useState } from 'react';
import AxiosInstance from '../AxiosInstance';
import { useEffect } from 'react';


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

export default function ChatModal({modal, setModal, id}) {
  // close modal
  const handleClose = ()=>{
    setModal(false)
  }
  const email = localStorage.getItem('email')
  const navigate = useNavigate()
  const [edit, setEdit] = useState('')

  const handleChange = (event) =>{
    setEdit(event.target.value)
  }

  const handlePatch = (event) => {
    event.preventDefault()
    AxiosInstance.patch(`message/${email}/${id}/`,{
        message: edit
    }).then((res)=>{
        console.log('patch message', res.data)
        localStorage.removeItem('key')
        window.location.reload()
    })
  }
  const handleDelete = (event) => {
    event.preventDefault()
    AxiosInstance.delete(`message/${email}/${id}/`).then((res)=>{
        console.log('delete message', res.data)
        localStorage.removeItem('key')
        window.location.reload()
      })
    }
    useEffect(()=>{
      AxiosInstance.get(`message/${email}/${id}/`).then((res)=>{
        console.log('fetch data', res.data)
        setEdit(res.data[0].message)
      })

    },[id])

  return (  
  
    <div>
      <Modal
        open={modal}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <form onSubmit={handlePatch}>
            <Typography id="modal-modal-title" variant="h6" component="h2">
              You clicked on "{edit}"
            </Typography>
            <Box className="myModalForm" marginTop='20px'>
              <TextField
                fullWidth 
                label="Edit message"
                value={edit}
                onChange={handleChange}
              />
            </Box>
            
            <Box className="myModalForm" marginTop='30px' marginBottom='20px'>
              <Button variant="contained" fullWidth type='submit'>Edit message </Button>
            </Box>
          </form>
          <form onSubmit={handleDelete}>
            <Box className="myModalForm" marginTop='30px' marginBottom='20px'>
              <Button variant="contained" fullWidth type='submit'>DELETE</Button>
            </Box>
          </form>
        </Box>
      </Modal>
    </div>
  );
}