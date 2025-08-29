import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import CssBaseline from '@mui/material/CssBaseline';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import MenuIcon from '@mui/icons-material/Menu';
import { useState } from 'react';
import Sidebar from './nav/Sidebar';
import MiniSidebar from './nav/MiniSidebar';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
export default function MyDrawer({content}) {
    const [open, setOpen] = useState(true)
    const handleClick = () =>{
        setOpen(!open)
    }
    return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
        <IconButton onClick={handleClick}>
            <MenuIcon/>
        </IconButton>
          <Typography variant="h6" noWrap component="div" marginLeft='30px'>
            Welcome
          </Typography>
        </Toolbar>
      </AppBar>
      {open? <Sidebar/>:<MiniSidebar/>}
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        {content}
      </Box>
    </Box>
  );
}
