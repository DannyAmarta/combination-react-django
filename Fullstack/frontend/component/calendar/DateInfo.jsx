import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { useLocation } from 'react-router-dom';
import Box from '@mui/material/Box'
import AxiosInstance from '../AxiosInstance'
import Button from '@mui/material/Button'

function DateInfo() {
  const { id } = useParams()
  const [event, setEvent] = useState({})

  const navigate = useNavigate()

  const location = useLocation();
  const source = location.state?.source;

  useEffect(() => {
    const email = localStorage.getItem('email');
    if (source === 'private' && email) {
      AxiosInstance.get(`calendar/private/${email}/${id}/`).then(res => {
        setEvent(res.data);
      });
    } 
    else {
      AxiosInstance.get(`calendar/${id}/`).then(res => {
        setEvent(res.data);
      });
    }
  },[id, source])

  const handleSubmit = (event) => {
    event.preventDefault()
    const email = localStorage.getItem('email')
    if (source === 'private' && email) {
      AxiosInstance.delete(`calendar/private/${email}/${id}/`).then(res =>{
        console.log('delete private', res.data)
        navigate('/schedule')
      })
    }
    else{
      AxiosInstance.delete(`calendar/${id}/`).then(res =>{
        console.log('delete', res.data)
        navigate('/schedule')
      })
    }

  }
  return (
    <Box>
      <form onSubmit={handleSubmit}>
      <Box className="myTitleInfo">{event.title}</Box>

      <Box className="myDetailInfo" mb={1}>
        {event.start} until {event.end}
      </Box>

      <Box className="myDetailInfo" mb={3}>
        Status: {event.status}
      </Box>
      
      <Box className="myDetailInfo" mb={3}>
        Shared by: {event.email}
      </Box>

      <Box className="myDescriptionInfo">{event.description}</Box>
      <Button type="submit" variant="contained">DELETE</Button>
      </form>
    </Box>
  )
}

export default DateInfo