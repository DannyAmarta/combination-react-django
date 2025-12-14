import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import interactionPlugin from '@fullcalendar/interaction'
import multiMonthPlugin from '@fullcalendar/multimonth'
import { useEffect, useMemo, useState } from 'react'
import AxiosInstance from '../AxiosInstance'
import MyModal from '../message compo/Modal';
import { useNavigate } from 'react-router';
import tippy from 'tippy.js';
import 'tippy.js/dist/tippy.css';
import MultipleSelect from '../form/MultiSelectField';
import CalenderFieldNoDefault from '../form/CalenderFieldNoDefault';
import dayjs from 'dayjs';
import Box from '@mui/material/Box';
import { styled, useTheme } from '@mui/material/styles';
import { CalendarMonth, FilterList, DateRange } from '@mui/icons-material';

import { useRef } from 'react';  // <-- add this


const normalizeEvent = (e, source) => {
  const start = dayjs(e.start).format('YYYY-MM-DD');

  // backend end is INCLUSIVE → FullCalendar needs EXCLUSIVE
  const end = e.end
    ? dayjs(e.end).add(1, 'day').format('YYYY-MM-DD')
    : undefined;

  return {
    id: e.id,
    title: e.title,
    start,
    end,
    allDay: true,
    status: e.status,
    description: e.description,
    source,
  };
};


const getContrastColor = (hexColor) => {
  if (!hexColor) return '#000000';
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? '#000000' : '#ffffff';
};

const adjustColor = (color, percent) => {
  const num = parseInt(color.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = (num >> 16) + amt;
  const G = (num >> 8 & 0x00FF) + amt;
  const B = (num & 0x0000FF) + amt;
  return '#' + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
    (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
    (B < 255 ? B < 1 ? 0 : B : 255))
    .toString(16).slice(1);
};

const PaperContainer = styled('div')(({ theme }) => ({
  borderRadius: 24,
  display: 'flex',
  flexDirection: 'column',
  width: '80vw',
  background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
  boxShadow: '0 20px 60px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)',
  overflow: 'visible',
  padding: '2rem',
  [theme.breakpoints.down('md')]: {
    width: '100%',
    padding: '1rem',
  },
}));

const FilterSection = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${adjustColor(theme.palette.primary.main, 20)} 100%)`,
  borderRadius: '20px',
  padding: '2rem',
  marginBottom: '2rem',
  boxShadow: `0 10px 40px ${theme.palette.primary.main}40`,
  backdropFilter: 'blur(10px)',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 100%)',
    pointerEvents: 'none',
  },
  [theme.breakpoints.down('md')]: {
    padding: '1.5rem',
  },
}));

const FilterBox = styled(Box)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.15)',
  backdropFilter: 'blur(20px)',
  borderRadius: '16px',
  padding: '1rem',
  border: '2px solid rgba(255, 255, 255, 0.3)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
  transition: 'all 0.3s ease',
  position: 'relative',
  zIndex: 1,
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 12px 48px rgba(0, 0, 0, 0.15)',
    background: 'rgba(255, 255, 255, 0.2)',
  },
}));

// const CalendarWrapper = styled('div')(({ theme }) => ({
//   /* normal events */
//   '& .fc-daygrid-event-harness': {
//     opacity: 1,
//     filter: 'none',
//     transition: 'opacity 0.2s ease',
//   },

//   /* ✅ events from other months */
//   '& .fc-event-outside-month': {
//     opacity: 0.4,
//     filter: 'saturate(60%)',
//   },
// }));

const CalendarWrapper = styled('div')(({ theme }) => ({
  padding: '0',
  position: 'relative',

  '& .fc-theme-standard .fc-scrollgrid, & .fc-theme-standard td, & .fc-theme-standard th': {
    border: 0,
  },

  '& .fc': {
    background: 'rgba(255, 255, 255, 0.6)',
    backdropFilter: 'blur(20px)',
    borderRadius: '24px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
    padding: '2rem',
    border: '1px solid rgba(255, 255, 255, 0.8)',
    maxWidth: '100%',
    width: '100%',
    overflowX: 'hidden',
  },

  '& .fc .fc-scroller, & .fc .fc-scroller-harness, & .fc .fc-scroller-liquid-absolute': {
    overflowX: 'hidden !important',
  },

  '& .fc .fc-scrollgrid': {
    width: '100% !important',
    tableLayout: 'fixed',
    borderCollapse: 'collapse',
    borderSpacing: 0,
  },

  '& .fc .fc-scrollgrid-sync-table': {
    width: '100% !important',
    tableLayout: 'fixed',
  },

  '& .fc .fc-scrollgrid td, & .fc .fc-scrollgrid th': {
    minWidth: 0,
    padding: 0,
    maxWidth: '100%',
  },

  '& .fc-daygrid-day': {
    padding: '6px',
    background: 'transparent',
  },
  '& .fc-daygrid-day-frame': {
    background: 'rgba(255, 255, 255, 0.3)',
    borderRadius: '16px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    padding: '12px',
    position: 'relative',
    overflow: 'visible',
    border: '1px solid rgba(255, 255, 255, 0.4)',
    transition: 'all 0.3s ease',
    minHeight: '100px',
  },

  '& .fc-daygrid-day-frame:hover': {
    boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
    backgroundColor: 'rgba(255,255,255,0.4)',
  },

  '& .fc-daygrid-day-number': {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    fontSize: '0.875rem',
    fontWeight: 700,
    color: theme.palette.text.primary,
    transition: 'all 0.3s ease',
  },

  '& .fc-day-today .fc-daygrid-day-frame': {
    background: `linear-gradient(135deg, ${theme.palette.primary.main}15 0%, ${theme.palette.secondary.main}15 100%)`,
    border: `2px solid ${theme.palette.primary.main}`,
    boxShadow: `0 8px 24px ${theme.palette.primary.main}40`,
  },

  '& .fc-day-today .fc-daygrid-day-number': {
    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
    color: '#ffffff',
    fontWeight: 800,
    boxShadow: `0 4px 12px ${theme.palette.primary.main}60`,
  },

  '& .fc-daygrid-event': {
    marginTop: '6px',
    borderRadius: '8px',
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
  },

  '& .fc-event': {
    position: 'relative',
    // zIndex: 2,
    borderRadius: '10px',
    padding: '4px 8px',
    fontSize: '0.8rem',
    fontWeight: 600,
    border: 'none',
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },

  '& .fc-event:hover': {
    boxShadow: '0 6px 16px rgba(0,0,0,0.25)',
  },

  '& .fc-toolbar': {
    marginBottom: '2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '1rem',
    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${adjustColor(theme.palette.primary.main, 20)} 100%)`,
    padding: '1.25rem 1.5rem',
    borderRadius: '20px',
    boxShadow: `0 8px 32px ${theme.palette.primary.main}50`,
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    position: 'relative',
    overflow: 'hidden',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 100%)',
      pointerEvents: 'none',
    },
  },

  '& .fc-toolbar-title': {
    fontSize: '1.5rem',
    fontWeight: 800,
    color: getContrastColor(theme.palette.primary.main),
    letterSpacing: '-0.5px',
    textShadow: '0 2px 4px rgba(0,0,0,0.1)',
    position: 'relative',
    zIndex: 1,
  },

  '& .fc-button': {
    background: 'rgba(255, 255, 255, 0.25)',
    color: getContrastColor(theme.palette.primary.main),
    border: '2px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '12px',
    fontSize: '0.875rem',
    fontWeight: 600,
    padding: '8px 16px',
    transition: 'all 0.3s ease',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    position: 'relative',
    zIndex: 1,
  },

  '& .fc-button:hover': {
    background: 'rgba(255, 255, 255, 0.4)',
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },

  '& .fc-button.fc-button-active': {
    background: `linear-gradient(135deg, ${theme.palette.secondary.main}, ${adjustColor(theme.palette.secondary.main, 20)})`,
    color: getContrastColor(theme.palette.secondary.main),
    fontWeight: 700,
    boxShadow: `0 6px 20px ${theme.palette.secondary.main}60`,
    borderColor: 'transparent',
  },

  '& .fc-button:focus': {
    boxShadow: `0 0 0 3px ${theme.palette.secondary.main}40`,
    outline: 'none',
  },

  '& .fc-day-other .fc-daygrid-day-frame': {
    backgroundColor: 'rgba(200, 200, 200, 0.2)',
    opacity: 1,
    border: '1px solid rgba(0, 0, 0, 0.1)',
    boxShadow: 'none',
  },

  '& .fc-day-other .fc-daygrid-day-number': {
    color: theme.palette.text.disabled,
    fontWeight: 400,
    opacity: 0.6,
    fontSize: '0.75rem',
  },

  // '& .fc-day-other .fc-daygrid-day-events': {
  //   opacity: 0.5,
  // },
  /* Ensure current-month events stay fully opaque */
  // '& .fc-daygrid-day:not(.fc-day-other) .fc-daygrid-day-events .fc-event': {
  //   opacity: '1 !important',
  //   filter: 'none !important',
  // },
  // '& .fc-day-other .fc-event': {
  //   opacity: '0.45 !important',
  //   filter: 'saturate(70%)',
  // },
  /* 🔥 FADE OTHER-MONTH CELLS (NOT EVENTS) */
'& .fc-day-other .fc-daygrid-day-frame::after': {
  content: '""',
  position: 'absolute',
  inset: 0,
  background: 'rgba(255,255,255,0.55)',
  borderRadius: '16px',
  pointerEvents: 'none',
  zIndex: 1,
},

/* keep events above the overlay */
'& .fc-daygrid-day-events, & .fc-event': {
  position: 'relative',
  zIndex: 2,
},

  /* Ensure current-month events are FULL opacity */
  '& .fc-daygrid-day:not(.fc-day-other) .fc-daygrid-day-events': {
    opacity: 1,
    filter: 'none',
  },
  '& .fc-col-header-cell': {
    background: `linear-gradient(135deg, ${theme.palette.primary.main}10 0%, ${theme.palette.primary.main}05 100%)`,
    fontWeight: 700,
    fontSize: '0.875rem',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    color: theme.palette.primary.main,
    padding: '16px 8px',
    borderRadius: '12px 12px 0 0',
  },

  /* fade event segments rendered in other months */
'& .fc-event.fc-outside-month': {
  opacity: 0.45,
  filter: 'saturate(70%)',
},
//   '& .fc-event.fc-outside-month': {
//   opacity: '0.2 !important',
//   filter: 'grayscale(100%) !important',
//   backgroundColor: 'red !important',
// },
  [theme.breakpoints.down('md')]: {
    '& .fc': { 
      padding: '1rem',
    },
    '& .fc-toolbar': { 
      gap: '0.5rem',
      padding: '1rem',
      flexWrap: 'wrap',
    },
    '& .fc-daygrid-day-number': { 
      fontSize: '0.75rem', 
      width: '28px',
      height: '28px',
    },
    '& .fc-toolbar-title': { 
      fontSize: '1.1rem',
    },
    '& .fc-col-header-cell-cushion': { 
      fontSize: '0.75rem',
    },
    '& .fc-daygrid-day-frame': {
      minHeight: '80px',
      padding: '8px',
    },
    '& .fc-event': { 
      fontSize: '0.7rem', 
      padding: '2px 4px',
    },
    '& .fc-button': {
      padding: '6px 12px',
      fontSize: '0.75rem',
    },
  },
}));

const IconWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  marginBottom: '0.75rem',
  color: getContrastColor(theme.palette.primary.main),
  '& svg': {
    fontSize: '1.25rem',
    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
  },
}));

const FilterLabel = styled('span')(({ theme }) => ({
  fontSize: '0.875rem',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '1px',
  textShadow: '0 1px 2px rgba(0,0,0,0.1)',
}));

export default function Calendar() {
  const navigate = useNavigate();
  const theme = useTheme();
  const calendarRef = useRef(null);

  const [modal, setModal] = useState(false);
  const [calendar, setCalendar] = useState([]);
  const [date, setDate] = useState('');
  const [option, setOption] = useState([]); 
  const [selected, setSelected] = useState([]);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  useEffect(() => {
    const email = localStorage.getItem('email');

    Promise.all([
      AxiosInstance.get(`calendar/private/${email}/`),
      AxiosInstance.get('calendar/'),
    ])
      .then(([privateRes, publicRes]) => {
        const privateEvents = privateRes.data.map(e =>
          normalizeEvent(e, 'private')
        );
        const publicEvents = publicRes.data.map(e =>
          normalizeEvent(e, 'public')
        );

        const allEvents = [...privateEvents, ...publicEvents];
        const allOptions = [...new Set(allEvents.map(e => e.status))];

        setCalendar(allEvents);
        setOption(allOptions);
        setSelected(allOptions);
      })
      .catch(err => console.error('Failed fetching calendar data:', err));
  }, []);

  const handleChangeStart = (res) => setStartDate(res);
  const handleChangeEnd = (res) => setEndDate(res);

  // const filteredEvent = calendar.filter((event) =>
  //   selected.includes(event.status) &&
  //   (!startDate || dayjs(event.start).isAfter(dayjs(startDate))) &&
  //   (!endDate || dayjs(event.end).isBefore(dayjs(endDate)))
  // );

  const [visibleRange, setVisibleRange] = useState({ start: null, end: null });

 const filteredEvent = useMemo(() => {
    if (!visibleRange.start || !visibleRange.end) return [];

    return calendar.filter(event => {
      if (!selected.includes(event.status)) return false;

      const eventStart = dayjs(event.start);
      const eventEnd = event.end
        ? dayjs(event.end).subtract(1, 'day') // back to inclusive for logic
        : eventStart;

      if (startDate && eventEnd.isBefore(dayjs(startDate))) return false;
      if (endDate && eventStart.isAfter(dayjs(endDate))) return false;

      return (
        eventEnd.isAfter(visibleRange.start.subtract(1, 'day')) &&
        eventStart.isBefore(visibleRange.end.add(1, 'day'))
      );
    });
  }, [calendar, selected, startDate, endDate, visibleRange]);


  
    // to detect month changes  dynamically
  const handleDatesSet = (info) => {
    setVisibleRange({
      start: dayjs(info.start),
      end: dayjs(info.end).subtract(1, 'day'),
    });
  };



  const handleDateClick = (info) => {
    setModal(true);
    setDate(info.dateStr);
  };

  const handleEventClick = (data) => {
    navigate(`${data.event.id}/`, { state: { source: data.event.extendedProps.source } });
  };

  const eventClassNames = (arg) => {
    return arg.event.extendedProps.status;
  };

  const handleEventChange = (changeInfo) => {
    const updatedEvent = changeInfo.event;
    const email = localStorage.getItem('email');
    const source = updatedEvent.extendedProps.source;

    const endpoint =
      source === 'private'
        ? `calendar/private/${email}/${updatedEvent.id}/`
        : `calendar/${updatedEvent.id}/`;

    AxiosInstance.patch(endpoint, {
      title: updatedEvent.title,
      start: updatedEvent.startStr,
      end: updatedEvent.endStr,
      status: updatedEvent.extendedProps.status,
      description: updatedEvent.extendedProps.description
    }).then((res) => console.log('patch data', res.data))
      .catch((err) => console.error(`failed to patch ${source} data`, err));
  };

  // const handleEventDidMount = (info) => {
  //   const dayCell = info.el.closest('[data-date]');
  //   if (!dayCell) return;

  //   const segmentDate = dayjs(dayCell.dataset.date);

  //   let panelMonth;

  //   // ✅ multiMonth view
  //   const monthContainer = info.el.closest('.fc-multimonth-month');
  //   if (monthContainer) {
  //     panelMonth = dayjs(monthContainer.dataset.date).month();
  //   } 
  //   // ✅ normal dayGridMonth / others
  //   else {
  //     panelMonth = dayjs(info.view.currentStart).month();
  //   }

  //   if (segmentDate.month() !== panelMonth) {
  //     info.el.classList.add('fc-outside-month');
  //   }
  // };



  return (
    <PaperContainer>
      <FilterSection>
        <Box sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: 3,
          position: 'relative',
          zIndex: 1,
        }}>
          <FilterBox sx={{ flex: 1 }}>
            <IconWrapper>
              <FilterList />
              <FilterLabel>Filter Status</FilterLabel>
            </IconWrapper>
            <MultipleSelect
              option={option}
              selected={selected}
              setSelected={setSelected}
            />
          </FilterBox>
          
          <FilterBox sx={{ flex: 1 }}>
            <IconWrapper>
              <DateRange />
              <FilterLabel>Start Date</FilterLabel>
            </IconWrapper>
            <CalenderFieldNoDefault
              label="Start Date"
              value={startDate}
              setValue={handleChangeStart}
              base={date}
            />
          </FilterBox>
          
          <FilterBox sx={{ flex: 1 }}>
            <IconWrapper>
              <CalendarMonth />
              <FilterLabel>End Date</FilterLabel>
            </IconWrapper>
            <CalenderFieldNoDefault
              label="End Date"
              value={endDate}
              setValue={handleChangeEnd}
              base={date}
            />
          </FilterBox>
        </Box>
      </FilterSection>

      <MyModal setModal={setModal} modal={modal} clicked={date} />

      <CalendarWrapper>
        <FullCalendar
          datesSet={handleDatesSet}
          ref={calendarRef}
          height='auto'
          plugins={[dayGridPlugin, timeGridPlugin, listPlugin, multiMonthPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,listWeek,multiMonthFourMonth'
          }}
          views={{
            multiMonthFourMonth: {
              type: 'multiMonth',
              duration: { months: 4 },
              buttonText: 'QuadraM'
            }
          }}
          events={filteredEvent}
          dateClick={handleDateClick}
          eventClick={handleEventClick}
        // eventDidMount={handleEventDidMount}
          eventClassNames={eventClassNames}
          editable={true}
          dayMaxEvents={true}
          eventDrop={handleEventChange}
          eventResize={handleEventChange}
        />
      </CalendarWrapper>
    </PaperContainer>
  );
}
