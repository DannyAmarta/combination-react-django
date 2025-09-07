import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { useEffect } from 'react';
import { useState } from 'react';
import Button from '@mui/material/Button';
import AxiosInstance from '../AxiosInstance';

export default function CurrentTheme({value, options, handleChange}) {
  const Submission = (event) => {
    event.preventDefault()
    AxiosInstance.put(`activetheme/1/`,{theme:value}).then((res) =>{
      console.log('put activetheme', res.data)
    })
  } 
  // console.log({theme:value})

  return (
    <form onSubmit={Submission}>
      <h1>Change current theme</h1>
      <Box sx={{ minWidth: 120 }}>
        <FormControl fullWidth>
          <InputLabel>Themes</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={value}
            label="Themes"
            onChange={handleChange}
          >
            {options?.map((option) =>(
              <MenuItem value={option.id}>{option.name}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
      <Button sx={{marginTop:'30px', width:'100%'}} type="submit" variant="contained">Submit theme</Button>
    </form>

  );
}
