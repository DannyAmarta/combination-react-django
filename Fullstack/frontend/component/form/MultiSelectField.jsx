import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Typography from '@mui/material/Typography';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};
export default function MultipleSelect({option, selected, setSelected}) {

  const handleChange = (event) => {
    const {
      target: { value },
    } = event;
    
    if(value.includes('all')){
      setSelected(
        selected.length === option.length? [] : option
      )
    }
    else{
      setSelected(
        // On autofill we get a stringified value.
        typeof value === 'string' ? value.split(',') : value,
      );
    }
  };

  return (
    <div>
      <FormControl sx={{ width: '100%' }}>
        <InputLabel id="demo-multiple-name-label">Sort by</InputLabel>
        <Select
          labelId="demo-multiple-name-label"
          id="demo-multiple-name"
          multiple
          value={selected}
          onChange={handleChange}
          MenuProps={MenuProps}
          renderValue={(selected) => selected.join(', ')}
        >
          <MenuItem value='all'>
              <FormControlLabel control={<Checkbox checked={selected.length === option.length} indeterminate={selected.length > 0 && selected.length < option.length} />}/>
              <Typography>Select all</Typography>
          </MenuItem>
          
          {option.map((option) => (
            <MenuItem
              key={option}
              value={option}
            >
              <FormControlLabel control={<Checkbox checked={selected.includes(option)} />}/>
              {option}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}
