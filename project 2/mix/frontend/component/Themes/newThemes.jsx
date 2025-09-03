import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import React from 'react'
import { useState } from 'react';
import { SketchPicker } from 'react-color';
import TextField from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Button from '@mui/material/Button';
import AxiosInstance from '../AxiosInstance';
import Divider from '@mui/material/Divider';

function NewThemes() {
  const [name, setName] = useState('')
  const handleName = (event) => {
    setName(event.target.value)
  }
  const [PrimaryColor, setPrimaryColor] = useState('')
  const handleChangePrimary = (color) => {
    setPrimaryColor(color.hex)
  }
  const [SecondaryColor, setSecondaryColor] = useState()
  const handleChangeSecondary = (color) => {
    setSecondaryColor(color.hex)
  }

  const [mode, setMode] = React.useState('');
  const handleChange = (event) => {
    setMode(event.target.value);
  };
  
  const submittedValue = {
    name : name,
    mode : mode,
    primary_color: PrimaryColor,
    secondary_color: SecondaryColor
  }
  const handleFormSubmit = () => {
    console.log('submittedValue', submittedValue)
    AxiosInstance.post('themes/', submittedValue).then(()=>{
      console.log('submitted theme', res.data)
    })
  }
  return (
    <div>
    <Divider component="li" />
        <h1>Create new color(THE COLOR PICKER MUST BE MOVED)</h1>
      <form onSubmit={handleFormSubmit}>
        <Box sx={{width:'50%', marginTop:'10px'}}>
          <Typography variant="h5">Color name</Typography>
          <TextField 
            id="outlined-basic" 
            variant="outlined" 
            fullWidth
            value={name}
            onChange={handleName}/>
        </Box>

        <Box sx={{width:'50%', marginTop:'20px'}}>
          <Typography variant="h5">Mode</Typography>
          <FormControl fullWidth>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={mode}
              onChange={handleChange}
            >
              <MenuItem value={"light"}>Light</MenuItem>
              <MenuItem value={"dark"}>Dark</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <Box sx={{display:'flex', justifyContent:'flex-start', gap:'20px'}}>
          <Box sx={{marginTop:'30px'}}>
            <Typography variant="h5">Primary Color</Typography>
            <Box sx={{marginTop:'10px'}}>
              <SketchPicker
                color={ PrimaryColor }
                onChange ={ handleChangePrimary }
                />
            </Box>
          </Box>
          <Box sx={{marginTop:'30px'}}>
            <Typography variant="h5">Secondary Color</Typography>
            <Box sx={{marginTop:'10px'}}>
              <SketchPicker
                color={ SecondaryColor }
                onChange ={ handleChangeSecondary}
                />
            </Box>
          </Box>
        </Box>
        <Box sx={{width:'50%', marginTop:'30px'}}>
          <Button type="submit" variant="contained" fullWidth>Submit new theme</Button>
        </Box>
      </form>
            
        
          
        

      
    </div>
  )
}

export default NewThemes