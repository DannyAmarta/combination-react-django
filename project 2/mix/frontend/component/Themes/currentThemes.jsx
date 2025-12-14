import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { useState } from 'react';
import Button from '@mui/material/Button';
import AxiosInstance from '../AxiosInstance';
import { Divider, TextField, Typography, Paper, Chip } from '@mui/material';
import { SketchPicker } from 'react-color';
import { styled, useTheme } from '@mui/material/styles';
import { Palette, Edit, Add, Check, ColorLens, Brightness4, Brightness7 } from '@mui/icons-material';

const getContrastColor = (hexColor) => {
  if (!hexColor) return '#000000';
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? '#000000' : '#ffffff';
};

const adjustColor = (color, percent) => {
  const num = parseInt(color.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = (num >> 16) + amt;
  const G = (num >> 8 & 0x00FF) + amt;
  const B = (num & 0x0000FF) + amt;
  return '#' + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
    (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
    (B < 255 ? B < 1 ? 0 : B : 255))
    .toString(16).slice(1);
};

const OuterWrapper = styled('div')(({ theme }) => ({
  minHeight: '100vh',
  width: '100%',
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${adjustColor(theme.palette.primary.main, 30)} 100%)`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: theme.spacing(3),
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '-50%',
    right: '-50%',
    width: '100%',
    height: '100%',
    background: `radial-gradient(circle, ${theme.palette.secondary.main}30 0%, transparent 70%)`,
    animation: 'float 20s ease-in-out infinite',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: '-50%',
    left: '-50%',
    width: '100%',
    height: '100%',
    background: `radial-gradient(circle, ${theme.palette.secondary.main}20 0%, transparent 70%)`,
    animation: 'float 25s ease-in-out infinite reverse',
  },
  '@keyframes float': {
    '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
    '50%': { transform: 'translate(50px, 50px) scale(1.1)' },
  },
  [theme.breakpoints.up('sm')]: {
    padding: theme.spacing(4),
  },
}));

const PaperContainer = styled(Paper)(({ theme }) => ({
  borderRadius: 32,
  display: 'flex',
  flexDirection: 'column',
  width: '1200px',
  maxWidth: '95vw',
  background: 'rgba(255, 255, 255, 0.75)',
  backdropFilter: 'blur(20px)',
  padding: theme.spacing(5),
  boxShadow: '0 20px 60px rgba(0,0,0,0.2), 0 0 0 1px rgba(255,255,255,0.5)',
  gap: theme.spacing(4),
  position: 'relative',
  zIndex: 1,
  border: '2px solid rgba(255,255,255,0.5)',
  [theme.breakpoints.down('md')]: {
    width: '95%',
    padding: theme.spacing(3),
    borderRadius: 24,
  },
}));

const HeaderBar = styled('div')(({ theme }) => ({
  width: '100%',
  padding: theme.spacing(3),
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${adjustColor(theme.palette.primary.main, 20)} 100%)`,
  borderRadius: '20px',
  color: getContrastColor(theme.palette.primary.main),
  fontWeight: 800,
  fontSize: '2rem',
  textAlign: 'center',
  marginBottom: theme.spacing(2),
  boxShadow: `0 10px 40px ${theme.palette.primary.main}60`,
  position: 'relative',
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.spacing(2),
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 100%)',
    pointerEvents: 'none',
  },
  '& svg': {
    fontSize: '2.5rem',
    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))',
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: '1.5rem',
    '& svg': {
      fontSize: '2rem',
    },
  },
}));

const Section = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2.5),
  padding: theme.spacing(3),
  background: 'rgba(255, 255, 255, 0.5)',
  backdropFilter: 'blur(10px)',
  borderRadius: '20px',
  border: '2px solid rgba(255, 255, 255, 0.6)',
  boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
  transition: 'all 0.3s ease',
  '&:hover': {
    boxShadow: '0 12px 48px rgba(0,0,0,0.15)',
    transform: 'translateY(-2px)',
  },
}));

const SectionTitle = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  marginBottom: theme.spacing(1),
  '& svg': {
    fontSize: '1.75rem',
    color: theme.palette.primary.main,
    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
  },
}));

const ThemeCard = styled(Box)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.8)',
  backdropFilter: 'blur(10px)',
  borderRadius: '20px',
  padding: theme.spacing(2.5),
  border: '2px solid rgba(255, 255, 255, 0.6)',
  boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1.5),
  transition: 'all 0.3s ease',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 100%)',
    pointerEvents: 'none',
  },
  '&:hover': {
    transform: 'translateY(-6px)',
    boxShadow: '0 16px 48px rgba(0,0,0,0.2)',
    border: `2px solid ${theme.palette.primary.main}40`,
  },
}));

const ColorPreview = styled(Box)(({ bgcolor }) => ({
  backgroundColor: bgcolor,
  color: getContrastColor(bgcolor),
  width: '100%',
  height: 50,
  borderRadius: '12px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 700,
  fontSize: '0.9rem',
  textTransform: 'uppercase',
  letterSpacing: '1px',
  boxShadow: `0 4px 12px ${bgcolor}60`,
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 100%)',
    pointerEvents: 'none',
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    background: 'rgba(255, 255, 255, 0.9)',
    borderRadius: '12px',
    transition: 'all 0.3s ease',
    '& fieldset': {
      borderColor: 'rgba(0, 0, 0, 0.15)',
      borderWidth: '2px',
    },
    '&:hover fieldset': {
      borderColor: theme.palette.primary.main,
    },
    '&.Mui-focused': {
      background: 'rgba(255, 255, 255, 1)',
      boxShadow: `0 0 0 4px ${theme.palette.primary.main}20`,
      '& fieldset': {
        borderColor: theme.palette.primary.main,
        borderWidth: '2px',
      },
    },
  },
}));

const StyledFormControl = styled(FormControl)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    background: 'rgba(255, 255, 255, 0.9)',
    borderRadius: '12px',
    transition: 'all 0.3s ease',
    '& fieldset': {
      borderColor: 'rgba(0, 0, 0, 0.15)',
      borderWidth: '2px',
    },
    '&:hover fieldset': {
      borderColor: theme.palette.primary.main,
    },
    '&.Mui-focused': {
      background: 'rgba(255, 255, 255, 1)',
      boxShadow: `0 0 0 4px ${theme.palette.primary.main}20`,
      '& fieldset': {
        borderColor: theme.palette.primary.main,
        borderWidth: '2px',
      },
    },
  },
  '& .MuiInputLabel-root': {
    fontWeight: 600,
    '&.Mui-focused': {
      color: theme.palette.primary.main,
    },
  },
}));

const GlassButton = styled(Button)(({ theme }) => ({
  borderRadius: '14px',
  padding: '14px 28px',
  fontSize: '1rem',
  fontWeight: 700,
  textTransform: 'none',
  boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
  transition: 'all 0.3s ease',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 100%)',
    pointerEvents: 'none',
  },
  '&:hover': {
    transform: 'translateY(-3px)',
    boxShadow: '0 12px 36px rgba(0,0,0,0.3)',
  },
  '&:active': {
    transform: 'translateY(-1px)',
  },
}));

const ColorPickerWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  background: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(10px)',
  borderRadius: '16px',
  border: '2px solid rgba(255, 255, 255, 0.6)',
  boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
  '& .sketch-picker': {
    boxShadow: 'none !important',
    border: 'none !important',
    background: 'transparent !important',
  },
}));

const GlassDivider = styled(Divider)(({ theme }) => ({
  borderColor: 'rgba(0, 0, 0, 0.1)',
  borderWidth: '1px',
  margin: theme.spacing(2, 0),
  background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.1), transparent)',
  height: '2px',
  border: 'none',
}));

export default function CurrentTheme({ value, options, handleChange }) {
  const theme = useTheme();
  const [show, setShow] = useState(false);
  const [backendError, setBackendError] = useState('');
  const [benar, setBenar] = useState(false);
  
  const Submission = (event) => {
    setShow(true);
    event.preventDefault();
    AxiosInstance.put(`activetheme/1/`, { theme: value })
      .then((res) => {
        console.log('put activetheme', res.data);
        setBenar(true);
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
  
  const [SecondaryColor, setSecondaryColor] = useState('');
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
  
  const handleFormSubmit = (event) => {
    event.preventDefault();
    console.log('submittedValue', submittedValue);
    AxiosInstance.post('themes/', submittedValue).then(() => {
      console.log('submitted theme', submittedValue);
    });
  };

  return (
    <OuterWrapper>
      {show && (
        <Box
          sx={{
            position: 'fixed',
            top: 20,
            right: 20,
            zIndex: 9999,
            animation: 'slideIn 0.3s ease',
            '@keyframes slideIn': {
              from: { transform: 'translateX(400px)', opacity: 0 },
              to: { transform: 'translateX(0)', opacity: 1 },
            },
          }}
        >
          <Chip
            icon={benar ? <Check /> : undefined}
            label={benar ? 'Successfully submitted! Page will reload...' : backendError}
            sx={{
              background: benar 
                ? 'linear-gradient(135deg, #10B981, #34D399)'
                : 'linear-gradient(135deg, #EF4444, #F87171)',
              color: '#fff',
              fontWeight: 700,
              fontSize: '1rem',
              padding: '24px 16px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            }}
          />
        </Box>
      )}

      <PaperContainer elevation={0}>
        <HeaderBar>
          <Palette />
          <span>Theme Manager</span>
        </HeaderBar>

        <Section>
          <SectionTitle>
            <ColorLens />
            <Typography variant="h5" sx={{ fontWeight: 700, color: theme.palette.text.primary }}>
              Available Color Palettes
            </Typography>
          </SectionTitle>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                md: 'repeat(3, 1fr)',
                lg: 'repeat(4, 1fr)',
              },
              gap: 3,
            }}
          >
            {options?.map((themeOption) => (
              <ThemeCard key={themeOption.id}>
                <Typography sx={{ fontWeight: 800, fontSize: '1.1rem', color: theme.palette.text.primary }}>
                  {themeOption.name}
                </Typography>
                <ColorPreview bgcolor={themeOption.primary_color}>
                  Primary
                </ColorPreview>
                <ColorPreview bgcolor={themeOption.secondary_color}>
                  Secondary
                </ColorPreview>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                  <Button
                    component="a"
                    href={`/edit/${themeOption.id}/`}
                    startIcon={<Edit />}
                    sx={{
                      flex: 1,
                      background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${adjustColor(theme.palette.primary.main, 20)})`,
                      color: getContrastColor(theme.palette.primary.main),
                      fontWeight: 600,
                      borderRadius: '10px',
                      textTransform: 'none',
                      boxShadow: `0 4px 12px ${theme.palette.primary.main}40`,
                      '&:hover': {
                        transform: 'scale(1.05)',
                        boxShadow: `0 6px 20px ${theme.palette.primary.main}60`,
                      },
                    }}
                  >
                    Edit
                  </Button>
                </Box>
              </ThemeCard>
            ))}
          </Box>
        </Section>

        <GlassDivider />

        <form onSubmit={Submission}>
          <Section>
            <SectionTitle>
              <Check />
              <Typography variant="h5" sx={{ fontWeight: 700, color: theme.palette.text.primary }}>
                Activate Theme
              </Typography>
            </SectionTitle>
            <StyledFormControl fullWidth>
              <InputLabel>Select Theme</InputLabel>
              <Select
                value={value}
                label="Select Theme"
                onChange={handleChange}
              >
                {options?.map((option) => (
                  <MenuItem key={option.id} value={option.id}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Box
                        sx={{
                          width: 24,
                          height: 24,
                          borderRadius: '50%',
                          background: `linear-gradient(135deg, ${option.primary_color}, ${option.secondary_color})`,
                          boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                        }}
                      />
                      <span style={{ fontWeight: 600 }}>{option.name}</span>
                    </Box>
                  </MenuItem>
                ))}
              </Select>
            </StyledFormControl>
            <GlassButton
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              startIcon={<Check />}
            >
              Apply Selected Theme
            </GlassButton>
          </Section>
        </form>

        <GlassDivider />

        <form onSubmit={handleFormSubmit}>
          <Section>
            <SectionTitle>
              <Add />
              <Typography variant="h5" sx={{ fontWeight: 700, color: theme.palette.text.primary }}>
                Create New Theme
              </Typography>
            </SectionTitle>
            
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Edit sx={{ fontSize: '1.2rem' }} />
                  Theme Name
                </Typography>
                <StyledTextField
                  placeholder="Enter theme name..."
                  variant="outlined"
                  fullWidth
                  value={name}
                  onChange={handleName}
                />
              </Box>

              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                  {mode === 'dark' ? <Brightness4 sx={{ fontSize: '1.2rem' }} /> : <Brightness7 sx={{ fontSize: '1.2rem' }} />}
                  Color Mode
                </Typography>
                <StyledFormControl fullWidth>
                  <Select
                    value={mode}
                    onChange={handleChangeEvent}
                    displayEmpty
                  >
                    <MenuItem value="">
                      <em>Select mode</em>
                    </MenuItem>
                    <MenuItem value="light">
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Brightness7 />
                        <span>Light Mode</span>
                      </Box>
                    </MenuItem>
                    <MenuItem value="dark">
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Brightness4 />
                        <span>Dark Mode</span>
                      </Box>
                    </MenuItem>
                  </Select>
                </StyledFormControl>
              </Box>
            </Box>

            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 4,
                alignItems: 'flex-start',
                justifyContent: 'center',
              }}
            >
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                  Primary Color
                </Typography>
                <ColorPickerWrapper>
                  <SketchPicker color={PrimaryColor} onChange={handleChangePrimary} />
                </ColorPickerWrapper>
                {PrimaryColor && (
                  <Box
                    sx={{
                      mt: 2,
                      p: 3,
                      backgroundColor: PrimaryColor,
                      color: getContrastColor(PrimaryColor),
                      borderRadius: '16px',
                      textAlign: 'center',
                      fontWeight: 700,
                      fontSize: '1.1rem',
                      boxShadow: `0 8px 24px ${PrimaryColor}60`,
                      letterSpacing: '1px',
                    }}
                  >
                    PREVIEW TEXT
                  </Box>
                )}
              </Box>
              
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                  Secondary Color
                </Typography>
                <ColorPickerWrapper>
                  <SketchPicker color={SecondaryColor} onChange={handleChangeSecondary} />
                </ColorPickerWrapper>
                {SecondaryColor && (
                  <Box
                    sx={{
                      mt: 2,
                      p: 3,
                      backgroundColor: SecondaryColor,
                      color: getContrastColor(SecondaryColor),
                      borderRadius: '16px',
                      textAlign: 'center',
                      fontWeight: 700,
                      fontSize: '1.1rem',
                      boxShadow: `0 8px 24px ${SecondaryColor}60`,
                      letterSpacing: '1px',
                    }}
                  >
                    PREVIEW TEXT
                  </Box>
                )}
              </Box>
            </Box>

            <GlassButton 
              type="submit" 
              variant="contained" 
              fullWidth 
              startIcon={<Add />}
              sx={{ 
                mt: 2,
                background: `linear-gradient(135deg, ${theme.palette.secondary.main}, ${adjustColor(theme.palette.secondary.main, 20)})`,
                '&:hover': {
                  background: `linear-gradient(135deg, ${adjustColor(theme.palette.secondary.main, -10)}, ${theme.palette.secondary.main})`,
                },
              }}
            >
              Create Theme
            </GlassButton>
          </Section>
        </form>
      </PaperContainer>
    </OuterWrapper>
  );
}