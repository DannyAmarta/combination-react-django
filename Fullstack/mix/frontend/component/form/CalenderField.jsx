import * as React from 'react';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import Box from '@mui/material/Box';
import { useEffect } from 'react';
import dayjs from 'dayjs';

export default function CalenderField({label, value, setValue, base}) {
  useEffect(()=>{
    setValue(dayjs(base))
  },[])
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          label={label}
          value={value}
          onChange={(newValue) => setValue(newValue)}
          slotProps={{
            textField: {
              fullWidth: true,
            },
          }}

        />
    </LocalizationProvider>
  );
}