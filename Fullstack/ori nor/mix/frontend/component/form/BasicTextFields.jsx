import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { Controller } from 'react-hook-form';

export default function BasicTextFields({label, name, control}) {
  return (
    <Controller
      name={name}
      control={control}
      render={({
        field:{onChange, value},
        fieldState: {error},
        formState
      })=>(
        <TextField
         id="outlined-basic" 
         label={label}
         value={value}
         onChange={onChange}
         error={error} 
         variant="outlined" 
         fullWidth
        />
      )}
    />

  );
}