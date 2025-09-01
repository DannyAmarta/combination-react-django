import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { useState } from 'react';
import { useEffect } from 'react';
import AxiosInstance from '../AxiosInstance';

export default function SelectField({label, value, onChange, onBlur, name}) {
    const [status, setStatus] = useState([])
    const collectData = () => {
        AxiosInstance.get('calendar-status/').then((res)=>{
            console.log('calendar-status', res.data)
            setStatus(res.data)
        })
    }
    useEffect(()=>{
        collectData()
    },[])
  return (
    <Box sx={{ minWidth: 120 }}>
      <FormControl fullWidth>
        <InputLabel>{label}</InputLabel>
        <Select
          value={value}
          label={label}
          name={name}
          onBlur={onBlur}
          onChange={onChange}
          fullWidth
        >
          {status?.map((data)=>(
            <MenuItem value={data.status} key={data.id}>{data.status}</MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
}