import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid' // a plugin!
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import interactionPlugin from '@fullcalendar/interaction'
import multiMonthPlugin from '@fullcalendar/multimonth'
import { useEffect } from 'react'
import AxiosInstance from '../AxiosInstance'
import { useState } from 'react';
import MyModal from '../message compo/Modal';
import { useNavigate } from 'react-router';
import tippy from 'tippy.js';
import 'tippy.js/dist/tippy.css';
import { Axios } from 'axios';
import MultipleSelect from '../form/MultiSelectField';
import CalenderField from '../form/CalenderField';
import dayjs from 'dayjs';
import Box from '@mui/material/Box';
import CalenderFieldNoDefault from '../form/CalenderFieldNoDefault';

export default function Calendar() {
  const navigate = useNavigate()

  const [modal, setModal] = useState(false)
  const [calendar, setCalendar] = useState([])
  const [date, setDate] = useState('')

  const [option, setOption] = useState([]) 
  const [selected, setSelected] = useState([]) 
  useEffect(()=>{
    const email = localStorage.getItem('email')
    email?
    AxiosInstance.get(`calendar/private/${email}/`).then((res)=>{
      console.log('fetch private calendardata', res.data)
      setCalendar(res.data)
      setOption([...new Set(res.data.map((event)=>event.status))])
      setSelected([...new Set(res.data.map((event)=>event.status))])
    })
    
    :
    AxiosInstance.get('calendar/').then((res)=>{
      console.log('fetch public calendardata', res.data)
      setCalendar(res.data)
      setOption([...new Set(res.data.map((event)=>event.status))])
      setSelected([...new Set(res.data.map((event)=>event.status))])
    })
   
  },[])


  const [startDate, setStartDate] = useState(null)
  const [endDate, setEndDate] = useState(null)
  const handleChangeStart = (res) => {
    setStartDate(res)
  }
  const handleChangeEnd = (res) => {
    setEndDate(res)
  }
  const filteredEvent = calendar.filter((event)=>
    selected.includes(event.status)&&
  (!startDate || dayjs(event.start).isAfter(dayjs(startDate)))&&
  (!endDate|| dayjs(event.end).isBefore(dayjs(endDate)))
  )

  //show modal
  const handleDateClick = (info) => {
    setModal(true)
    setDate(info.dateStr)
  }
  //Full event details
  const handleEventClick = (data) => {
    navigate(`${data.event.id}/`)
  }
  //popOver description status
  const handleEventDidMount = (info) => {
    tippy(info.el, {
      content: info.event.extendedProps.status,
      placement: 'top',
    });
  };
  const eventClassNames = (arg) => {
    return arg.event.extendedProps.status; // Must match your CSS class exactly
  };
  // Edit calendar
  const handleEventChange = (changeInfo) => {
    const updatedEvent = changeInfo.event;

    const email = localStorage.getItem('email')
    email?
    AxiosInstance.patch(`calendar/private/${email}/${updatedEvent.id}/`, {
      title: updatedEvent.title,
      start: updatedEvent.startStr,
      end: updatedEvent.endStr,
      status: updatedEvent.extendedProps.status,
      description: updatedEvent.extendedProps.description
    }).then((res)=>{
      console.log('patch private data', res.data)
    })

    :
    AxiosInstance.patch(`calendar/${updatedEvent.id}/`, {
      title: updatedEvent.title,
      start: updatedEvent.startStr,
      end: updatedEvent.endStr,
      status: updatedEvent.extendedProps.status,
      description: updatedEvent.extendedProps.description
    }).then((res)=>{
      console.log('patch public data', res.data)
    })
    
  }

  return (
    <div>

      <Box sx={{boxShadow:3,padding:"20px", display:'flex', justifyContent:'space-evenly', marginBottom:'20px'}}>
      <Box sx={{width:'30%'}}>
        <MultipleSelect
          option={option}
          selected={selected}
          setSelected={setSelected}
        />
      </Box>
      <Box sx={{width:'30%'}}>
        <CalenderFieldNoDefault
          label="Start-date"
          value={startDate}
          setValue={handleChangeStart}
          base={date}
          />
      </Box>
      <Box sx={{width:'30%'}}>
        <CalenderFieldNoDefault
          label="End-date"
          value={endDate}
          setValue={handleChangeEnd}
          base={date}
        />
      </Box>
    </Box>


    <MyModal
      setModal={setModal}
      modal={modal}
      clicked={date}
    />
    
    <FullCalendar
      plugins={[ dayGridPlugin, timeGridPlugin, listPlugin , multiMonthPlugin, interactionPlugin]}
      initialView="dayGridMonth"
      headerToolbar={{
        left: 'prev,next today',
        center: 'title',
        right: 'dayGridMonth,timeGridWeek,listWeek, multiMonthFourMonth'
      }}
      views={{
        multiMonthFourMonth:{
        type: 'multiMonth',
        duration: { months: 4 },
        buttonText: 'QuadraM'
        }
      }}
      events = {filteredEvent}
      dateClick={handleDateClick}
      eventClick={handleEventClick}
      eventDidMount={handleEventDidMount}
      eventClassNames={eventClassNames}
      editable={true}
      dayMaxEvents={true}
      eventDrop={handleEventChange}
      eventResize={handleEventChange}
    />
  </div>
  )
}