import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import CssBaseline from '@mui/material/CssBaseline';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import MenuIcon from '@mui/icons-material/Menu';
import { useState } from 'react';
import Sidebar from './Sidebar';
import MiniSidebar from './MiniSidebar';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Switcher from '../Themes/Switcher';
import Bar from './Bar';

export default function MyDrawer({content, value, onChange}) {
    
    const [open, setOpen] = useState(true)
    const handleClick = () =>{
      setOpen(!open)
    }
    return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1}}>
        <Toolbar>
        <IconButton onClick={handleClick}>
            <MenuIcon/>
        </IconButton>
          <Typography variant="h6" noWrap component="div" marginLeft='30px'>
            {localStorage.getItem('email')? "Welcome " + localStorage.getItem('email'): "please login first."}
          </Typography>
        <Box style={{ marginLeft: 'auto' }}>
          <Switcher
            value={value}
            handleChange={onChange}
          />
        </Box>
        </Toolbar>
      </AppBar>
      {/* {open? <Sidebar/>:<Bar/>} */}
      <Bar/>
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        {content}
      </Box>
    </Box>
  );
}
