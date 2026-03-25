import * as React from 'react';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import Box from '@mui/material/Box';
import { useEffect } from 'react';
import dayjs from 'dayjs';

export default function CalenderFieldNoDefault({label, value, setValue}) {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          label={label}
          value={value}
          onChange={setValue}
          slotProps={{
            textField: {
              fullWidth: true,
            },
          }}

        />
    </LocalizationProvider>
  );
}