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
import { useTheme } from '@mui/material/styles';

// ✅ Function to determine if text should be black or white based on background
const getContrastColor = (hexColor) => {
  if (!hexColor) return '#000000';
  
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  
  return luminance > 0.5 ? '#000000' : '#ffffff';
};

export default function MyDrawer({content, value, onChange}) {
    const theme = useTheme();
    const primaryColor = theme.palette.primary.main;
    const textColor = getContrastColor(primaryColor);
    
    const [open, setOpen] = useState(true)
    const handleClick = () =>{
      setOpen(!open)
    }
    
    return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1}}>
        <Toolbar>
        <IconButton onClick={handleClick} sx={{ color: textColor }}>
            <MenuIcon/>
        </IconButton>
          <Typography 
            variant="h6" 
            noWrap 
            component="div" 
            marginLeft='30px'
            sx={{ color: textColor }}
          >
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