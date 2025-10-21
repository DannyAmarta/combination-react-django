import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { useState } from 'react';
import Button from '@mui/material/Button';
import AxiosInstance from '../AxiosInstance';
import { Divider, TextField, Typography, Paper } from '@mui/material';
import { SketchPicker } from 'react-color';
import { styled } from '@mui/material/styles';

// ✅ Function to determine if text should be black or white based on background
const getContrastColor = (hexColor) => {
  if (!hexColor) return '#000000';
  
  // Remove # if present
  const hex = hexColor.replace('#', '');
  
  // Convert to RGB
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  
  // Calculate luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  
  // Return black for light backgrounds, white for dark backgrounds
  return luminance > 0.5 ? '#000000' : '#ffffff';
};

const OuterWrapper = styled('div')(({ theme }) => ({
  minHeight: '100vh',
  width: '100%',
  background: theme.palette.primary.main,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: theme.spacing(2),
  [theme.breakpoints.up('sm')]: {
    padding: theme.spacing(4),
  },
}));

const PaperContainer = styled(Paper)(({ theme }) => ({
  borderRadius: 24,
  display: 'flex',
  flexDirection: 'column',
  width: '1200px',
  background: '#ffffffaa',
  backdropFilter: 'blur(10px)',
  padding: theme.spacing(5),
  boxShadow: '0 12px 30px rgba(0,0,0,0.12)',
  gap: theme.spacing(4),
  [theme.breakpoints.down('md')]: {
    width: '95%',
    padding: theme.spacing(3),
  },
  border: '1px solid rgba(255,255,255,0.4)',
}));

const HeaderBar = styled('div')(({ theme }) => ({
  width: '100%',
  padding: theme.spacing(2),
  background: theme.palette.secondary.main,
  borderRadius: '16px',
  color: getContrastColor(theme.palette.secondary.main), // ✅ Auto contrast
  fontWeight: 600,
  fontSize: '1.5rem',
  textAlign: 'center',
  marginBottom: theme.spacing(3),
}));

const Section = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2.5),
}));

export default function CurrentTheme({ value, options, handleChange }) {
  const [show, setShow] = useState(false);
  const [backendError, setBackendError] = useState('');
  const [benar, setBenar] = useState(false);
  
  const Submission = (event) => {
    setShow(true);
    event.preventDefault();
    AxiosInstance.put(`activetheme/1/`, { theme: value })
      .then((res) => {
        console.log('put activetheme', res.data);
        setTimeout(() => {
          window.location.reload();
        }, 5000);
      })
      .catch((err) => {
        if (err.response && err.response.data) {
          console.log(err.response.data);
          const backendMsg = err.response.data.password
            ? err.response.data.password.join(' ')
            : 'Something went wrong';
          setBackendError(backendMsg);
          setBenar(false);
          console.log('backendError', backendMsg);
          setTimeout(() => {
            setShow(false);
          }, 5000);
        }
      });
  };

  const [name, setName] = useState('');
  const handleName = (event) => {
    setName(event.target.value);
  };
  
  const [PrimaryColor, setPrimaryColor] = useState('');
  const handleChangePrimary = (color) => {
    setPrimaryColor(color.hex);
  };
  
  const [SecondaryColor, setSecondaryColor] = useState();
  const handleChangeSecondary = (color) => {
    setSecondaryColor(color.hex);
  };

  const [mode, setMode] = React.useState('');
  const handleChangeEvent = (event) => {
    setMode(event.target.value);
  };

  const submittedValue = {
    name: name,
    mode: mode,
    primary_color: PrimaryColor,
    secondary_color: SecondaryColor,
  };
  
  const handleFormSubmit = () => {
    console.log('submittedValue', submittedValue);
    AxiosInstance.post('themes/', submittedValue).then(() => {
      console.log('submitted theme', submittedValue);
    });
  };

  return (
    <OuterWrapper>
      {show ? (
        benar ? (
          <Message label="Successfully submitted, CHECK YOUR EMAIL!" background="GREEN" />
        ) : (
          <Message label={backendError} background="RED" />
        )
      ) : null}
      <PaperContainer elevation={3}>
        <HeaderBar>Theme Manager</HeaderBar>

        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          The color palette that has been made
        </Typography>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 3,
            justifyContent: 'flex-start',
          }}
        >
          {options?.map((theme) => (
            <Box
              key={theme.id}
              sx={{
                boxShadow: 2,
                width: { xs: '100%', sm: '45%', md: '20%' },
                borderRadius: 3,
                padding: 2,
                backgroundColor: '#fafafa',
                display: 'flex',
                flexDirection: 'column',
                gap: 1,
                transition: 'transform 0.2s ease',
                '&:hover': {
                  transform: 'translateY(-3px)',
                  boxShadow: 4,
                },
              }}
            >
              <Typography sx={{ fontWeight: 'bold' }}>{theme.name}</Typography>
              {/* ✅ Primary color with auto contrast text */}
              <Box
                sx={{
                  backgroundColor: theme.primary_color,
                  color: getContrastColor(theme.primary_color),
                  width: '100%',
                  height: 40,
                  borderRadius: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 500,
                  fontSize: '0.875rem',
                }}
              >
                Primary
              </Box>
              {/* ✅ Secondary color with auto contrast text */}
              <Box
                sx={{
                  backgroundColor: theme.secondary_color,
                  color: getContrastColor(theme.secondary_color),
                  width: '100%',
                  height: 40,
                  borderRadius: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 500,
                  fontSize: '0.875rem',
                }}
              >
                Secondary
              </Box>
              <Box>
                <a
                  href={`/edit/${theme.id}/`}
                  style={{
                    textDecoration: 'none',
                    color: '#1976d2',
                    fontWeight: 500,
                  }}
                >
                  Edit {theme.name}
                </a>
              </Box>
            </Box>
          ))}
        </Box>

        <form onSubmit={Submission}>
          <Section>
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              Change current theme
            </Typography>
            <FormControl fullWidth>
              <InputLabel>Themes</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={value}
                label="Themes"
                onChange={handleChange}
              >
                {options?.map((option) => (
                  <MenuItem key={option.id} value={option.id}>
                    {option.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Button
              sx={{ mt: 2 }}
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
            >
              Submit theme
            </Button>
          </Section>
        </form>

        <Divider />

        <form onSubmit={handleFormSubmit}>
          <Section>
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              Create new color
            </Typography>
            <Box sx={{ width: { xs: '100%', md: '50%' } }}>
              <Typography variant="subtitle1">Color name</Typography>
              <TextField
                id="outlined-basic"
                variant="outlined"
                fullWidth
                value={name}
                onChange={handleName}
              />
            </Box>

            <Box sx={{ width: { xs: '100%', md: '50%' } }}>
              <Typography variant="subtitle1">Mode</Typography>
              <FormControl fullWidth>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={mode}
                  onChange={handleChangeEvent}
                >
                  <MenuItem value={'light'}>Light</MenuItem>
                  <MenuItem value={'dark'}>Dark</MenuItem>
                </Select>
              </FormControl>
            </Box>

            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 4,
                alignItems: 'flex-start',
              }}
            >
              <Box>
                <Typography variant="subtitle1">Primary Color</Typography>
                <SketchPicker color={PrimaryColor} onChange={handleChangePrimary} />
                {/* ✅ Preview with auto contrast */}
                {PrimaryColor && (
                  <Box
                    sx={{
                      mt: 2,
                      p: 2,
                      backgroundColor: PrimaryColor,
                      color: getContrastColor(PrimaryColor),
                      borderRadius: 1,
                      textAlign: 'center',
                      fontWeight: 500,
                    }}
                  >
                    Preview Text
                  </Box>
                )}
              </Box>
              <Box>
                <Typography variant="subtitle1">Secondary Color</Typography>
                <SketchPicker
                  color={SecondaryColor}
                  onChange={handleChangeSecondary}
                />
                {/* ✅ Preview with auto contrast */}
                {SecondaryColor && (
                  <Box
                    sx={{
                      mt: 2,
                      p: 2,
                      backgroundColor: SecondaryColor,
                      color: getContrastColor(SecondaryColor),
                      borderRadius: 1,
                      textAlign: 'center',
                      fontWeight: 500,
                    }}
                  >
                    Preview Text
                  </Box>
                )}
              </Box>
            </Box>

            <Button type="submit" variant="contained" fullWidth sx={{ mt: 3 }}>
              Submit new theme
            </Button>
          </Section>
        </form>
      </PaperContainer>
    </OuterWrapper>
  );
}