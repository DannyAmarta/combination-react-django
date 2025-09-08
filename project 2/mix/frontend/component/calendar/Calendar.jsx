import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import interactionPlugin from '@fullcalendar/interaction'
import multiMonthPlugin from '@fullcalendar/multimonth'
import { useEffect, useState } from 'react'
import AxiosInstance from '../AxiosInstance'
import MyModal from '../message compo/Modal';
import { useNavigate } from 'react-router';
import tippy from 'tippy.js';
import 'tippy.js/dist/tippy.css';
import MultipleSelect from '../form/MultiSelectField';
import CalenderFieldNoDefault from '../form/CalenderFieldNoDefault';
import dayjs from 'dayjs';
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';

const PaperContainer = styled('div')(({ theme }) => ({
  borderRadius: 24,
  display: 'flex',
  flexDirection: 'column',
  width: '80vw',
  background: '#f9fafb',
  boxShadow:
    'rgba(0, 0, 0, 0.25) 0px 8px 20px, rgba(0, 0, 0, 0.1) 0px 4px 6px',
  overflow: 'visible',
  [theme.breakpoints.down('md')]: {
    width: '100%',
  },
}));

// === Custom FullCalendar styling: rounded day "cards" with gaps ===
const CalendarWrapper = styled('div')(({ theme }) => ({
  padding: '1rem',
  // '*': {
  //   outline: '1px solid rgba(255, 0, 0, 0.2)',
  // },

  '& .fc-theme-standard .fc-scrollgrid, & .fc-theme-standard td, & .fc-theme-standard th': {
    border: 0,
  },
  '& .fc': {
    background: '#fff',
    borderRadius: '16px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    padding: '1rem',
    maxWidth: '100%',
     width: '100%',
    overflowX: 'hidden',
  },
  '& .fc .fc-scroller, & .fc .fc-scroller-harness, & .fc .fc-scroller-liquid-absolute': {
    overflowX: 'hidden !important',  // ✅ force no horizontal scroll
  },

  '& .fc .fc-scrollgrid': {
    width: '100% !important',
    tableLayout: 'fixed',
    borderCollapse: 'collapse',
  },

  '& .fc .fc-scrollgrid-sync-table': {
    width: '100% !important',
    tableLayout: 'fixed',
  },

  '& .fc .fc-scrollgrid td, & .fc .fc-scrollgrid th': {
    minWidth: 0,
    padding: 0,
  },
    '& .fc .fc-scrollgrid': {
    width: '100%',
    tableLayout: 'fixed',    // ✅ columns always fit container
    borderCollapse: 'collapse',
    borderSpacing: 0,        // ✅ remove hidden extra width
  },

  '& .fc .fc-scrollgrid td, & .fc .fc-scrollgrid th': {
    minWidth: 0,             // ✅ prevent cell forcing overflow
    padding: 0,
  },
  '& .fc-daygrid-day': {
    padding: '8px',
    background: 'transparent',
  },
  '& .fc-daygrid-day-frame': {
    background: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.12)',
    padding: '8px',
    overflow: 'visible',
  },
  '& .fc-daygrid-day-number': {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '28px',
    height: '28px',
    borderRadius: '9999px',
    fontSize: '0.8rem',
    fontWeight: 600,
    opacity: 0.8,
  },
  '& .fc-day-today .fc-daygrid-day-frame': {
    background: '#f0f7ff',
  },
  '& .fc-daygrid-event': {
    marginTop: '4px',
  },
  '& .fc-event': {
    borderRadius: '6px',
    padding: '2px 6px',
    fontSize: '0.75rem',
    fontWeight: 500,
  },
  '& .fc-toolbar': {
    marginBottom: '1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '1rem',
    background: theme.palette.primary.main,
    padding: '0.75rem 1rem',
    borderRadius: '12px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
  },
  '& .fc-toolbar-title': {
    fontSize: '1.25rem',
    fontWeight: 600,
    color: 'white',
    letterSpacing: '-0.5px',
  },
  '& .fc-button': {
    background: '#f3f4f6',
    color: '#374151',
    border: 'none',
    borderRadius: '8px',
    fontSize: '0.85rem',
    fontWeight: 500,
    padding: '6px 12px',
    transition: 'all 0.2s ease',
  },
  '& .fc-button:hover': {
    background: '#e5e7eb',
    color: '#111827',
  },
  '& .fc-button.fc-button-active': {
    background: '#2563eb',
    color: '#fff',
    fontWeight: 600,
    boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
  },
  '& .fc-button:focus': {
    boxShadow: '0 0 0 2px rgba(37,99,235,0.3)',
    outline: 'none',
  },
  '& .fc-day-other .fc-daygrid-day-frame': {
    backgroundColor: theme.palette.primary.main,
    opacity: 0.6,
  },
  '& .fc-day-other .fc-daygrid-day-number': {
    color: 'white',
    fontWeight: 500,
  },

  [theme.breakpoints.down('sm')]: {
    '&.fc': { padding: '0.25rem' },
    '& .fc-toolbar': { gap: '0.5rem' },
    '& .fc-daygrid-day-number': { fontSize: '0.65rem', padding: '2px' },
    '& .fc-toolbar-title': { fontSize: '1rem' },
    '& .fc-col-header-cell-cushion': { fontSize: '0.7rem' },
    '& .fc-daygrid-day-frame': {
      aspectRatio: '1 / 1',
      minHeight: 'unset',
      display: 'flex',
      flexDirection: 'column',
    },
    '& .fc-event': { fontSize: '0.65rem', padding: '1px 2px' },
  },
}))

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

  const handleChangeStart = (res) => setStartDate(res)
  const handleChangeEnd = (res) => setEndDate(res)

  const filteredEvent = calendar.filter((event)=>
    selected.includes(event.status)&&
    (!startDate || dayjs(event.start).isAfter(dayjs(startDate)))&&
    (!endDate|| dayjs(event.end).isBefore(dayjs(endDate)))
  )

  const handleDateClick = (info) => {
    setModal(true)
    setDate(info.dateStr)
  }

  const handleEventClick = (data) => {
    navigate(`${data.event.id}/`)
  }

  const handleEventDidMount = (info) => {
    tippy(info.el, {
      content: info.event.extendedProps.status,
      placement: 'top',
    });
  };

  const eventClassNames = (arg) => {
    return arg.event.extendedProps.status;
  };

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
    }).then((res)=>console.log('patch private data', res.data))
    :
    AxiosInstance.patch(`calendar/${updatedEvent.id}/`, {
      title: updatedEvent.title,
      start: updatedEvent.startStr,
      end: updatedEvent.endStr,
      status: updatedEvent.extendedProps.status,
      description: updatedEvent.extendedProps.description
    }).then((res)=>console.log('patch public data', res.data))
  }

  return (
    <PaperContainer>
      <Box sx={(theme) => ({
        fontSize: { xs: '0.75rem', md: '1rem' },
        p: { xs: 0.5, md: 1 },
        mb: 2,
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },   // ✅ column on phone, row on desktop
        justifyContent: 'space-evenly',
        alignItems: { xs: 'stretch', md: 'center' },  // ✅ stretch inputs full width on phone
        gap: 2,
        borderRadius: 2,
        backgroundColor: theme.palette.primary.main,
        color: 'white',  
        boxShadow: 3,
        mx: { xs: 1, md: 2 },  // ✅ left/right margin // ✅ smaller margin on phone
        mt: 2,  // ✅ top margin
    })}>
        <Box sx={{ width: { xs: '100%', md: '30%' }, bgcolor: 'white', borderRadius: 1, p: 1, color: 'inherit' }}>
          <MultipleSelect
            option={option}
            selected={selected}
            setSelected={setSelected}
          />
        </Box>
        <Box sx={{ width: { xs: '100%', md: '30%' }, bgcolor: 'white', borderRadius: 1, p: 1, color: 'inherit' }}>
          <CalenderFieldNoDefault
            label="Start-date"
            value={startDate}
            setValue={handleChangeStart}
            base={date}
          />
        </Box>
        <Box sx={{ width: { xs: '100%', md: '30%' }, bgcolor: 'white', borderRadius: 1, p: 1, color: 'inherit' }}>
          <CalenderFieldNoDefault
            label="End-date"
            value={endDate}
            setValue={handleChangeEnd}
            base={date}
          />
        </Box>
      </Box>

      <MyModal setModal={setModal} modal={modal} clicked={date} />

      <CalendarWrapper>
        <FullCalendar
          height='auto'
          plugins={[ dayGridPlugin, timeGridPlugin, listPlugin , multiMonthPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,listWeek,multiMonthFourMonth'
          }}
          views={{
            multiMonthFourMonth:{
              type: 'multiMonth',
              duration: { months: 4 },
              buttonText: 'QuadraM'
            }
          }}
          events={filteredEvent}
          dateClick={handleDateClick}
          eventClick={handleEventClick}
          eventDidMount={handleEventDidMount}
          eventClassNames={eventClassNames}
          editable={true}
          dayMaxEvents={true}
          eventDrop={handleEventChange}
          eventResize={handleEventChange}
        />
      </CalendarWrapper>
    </PaperContainer>
  )
}
