import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import Box from '@mui/material/Box'
import AxiosInstance from '../AxiosInstance'

function DateInfo() {
  const { id } = useParams()
  const [event, setEvent] = useState({})

  useEffect(() => {
    const email = localStorage.getItem('email')
    email?
    AxiosInstance.get(`calendar/private/${email}/${id}/`).then(res => {
      setEvent(res.data)
      console.log('each private data', res.data)
    })
    
    :
    AxiosInstance.get(`calendar/${id}/`).then(res => {
      setEvent(res.data)
      console.log('each public data', res.data)
    })
  }, [id])

  return (
    <Box>
      <Box className="myTitleInfo">{event.title}</Box>

      <Box className="myDetailInfo" mb={1}>
        {event.start} until {event.end}
      </Box>

      <Box className="myDetailInfo" mb={3}>
        Status: {event.status}
      </Box>

      <Box className="myDescriptionInfo">{event.description}</Box>
    </Box>
  )
}

export default DateInfo