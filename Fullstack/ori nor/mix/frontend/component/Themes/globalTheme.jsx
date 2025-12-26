import { createTheme } from '@mui/material/styles';

// ✅ Utility function to determine contrast color
export const getContrastColor = (hexColor) => {
  if (!hexColor) return '#000000';
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? '#000000' : '#ffffff';
};

// ✅ Utility function to adjust color brightness
export const adjustColor = (hexColor, percent) => {
  if (!hexColor) return '#ffffff';
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  const adjust = (color) => {
    const adjusted = Math.round(color + (255 - color) * (percent / 100));
    return Math.min(255, Math.max(0, adjusted));
  };
  return `#${adjust(r).toString(16).padStart(2, '0')}${adjust(g).toString(16).padStart(2, '0')}${adjust(b).toString(16).padStart(2, '0')}`;
};

// ✅ Create your custom theme
export const createAppTheme = (primaryColor = '#1976d2', secondaryColor = '#dc004e') => {
  const theme = createTheme({
    palette: {
      primary: {
        main: primaryColor,
        light: adjustColor(primaryColor, 20),
        dark: adjustColor(primaryColor, -20),
        contrastText: getContrastColor(primaryColor),
      },
      secondary: {
        main: secondaryColor,
        light: adjustColor(secondaryColor, 20),
        dark: adjustColor(secondaryColor, -20),
        contrastText: getContrastColor(secondaryColor),
      },
      background: {
        default: '#f5f5f5',
        paper: '#ffffff',
      },
    },
    typography: {
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
      h1: { fontWeight: 700 },
      h2: { fontWeight: 700 },
      h3: { fontWeight: 600 },
      h4: { fontWeight: 600 },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
    },
    shape: {
      borderRadius: 16,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            textTransform: 'none',
            fontWeight: 600,
            padding: '10px 24px',
            transition: 'all 0.3s ease',
            boxShadow: 'none',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
            },
          },
          contained: {
            background: `linear-gradient(135deg, ${primaryColor}, ${adjustColor(primaryColor, 15)})`,
            '&:hover': {
              background: `linear-gradient(135deg, ${adjustColor(primaryColor, -10)}, ${primaryColor})`,
            },
          },
          outlined: {
            borderWidth: '2px',
            '&:hover': {
              borderWidth: '2px',
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 24,
            boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
            transition: 'all 0.3s ease',
          },
          elevation1: {
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          },
          elevation2: {
            boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
          },
          elevation3: {
            boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 20,
            overflow: 'hidden',
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
            },
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 12,
              transition: 'all 0.3s ease',
              '& fieldset': {
                borderWidth: '2px',
                transition: 'all 0.3s ease',
              },
              '&:hover': {
                transform: 'translateY(-2px)',
                '& fieldset': {
                  borderColor: primaryColor,
                },
              },
              '&.Mui-focused': {
                transform: 'translateY(-2px)',
                boxShadow: `0 4px 12px ${primaryColor}30`,
                '& fieldset': {
                  borderWidth: '2px',
                },
              },
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            fontWeight: 600,
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            },
          },
        },
      },
      MuiAvatar: {
        styleOverrides: {
          root: {
            border: '3px solid white',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'scale(1.1)',
            },
          },
        },
      },
      MuiListItem: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            margin: '4px 8px',
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'translateX(8px)',
              backgroundColor: `${primaryColor}10`,
            },
            '&.Mui-selected': {
              backgroundColor: secondaryColor,
              color: getContrastColor(secondaryColor),
              '&:hover': {
                backgroundColor: adjustColor(secondaryColor, -10),
              },
            },
          },
        },
      },
      MuiTableRow: {
        styleOverrides: {
          root: {
            transition: 'all 0.3s ease',
            '&:hover': {
              backgroundColor: `${primaryColor}08`,
              '& td': {
                borderBottomColor: `${primaryColor}30`,
              },
            },
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            borderBottom: '1px solid #f0f0f0',
            transition: 'all 0.2s ease',
          },
          head: {
            background: `linear-gradient(135deg, ${primaryColor}15 0%, ${primaryColor}08 100%)`,
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '1px',
            color: primaryColor,
            borderBottom: `3px solid ${primaryColor}`,
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: 24,
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            background: `linear-gradient(135deg, ${primaryColor} 0%, ${adjustColor(primaryColor, 20)} 100%)`,
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            borderRadius: '0 24px 24px 0',
            boxShadow: '4px 0 20px rgba(0,0,0,0.1)',
          },
        },
      },
    },
  });

  return theme;
};

// ✅ Common styled component patterns you can reuse
export const commonStyles = {
  gradientText: (theme) => ({
    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    fontWeight: 700,
  }),

  glassMorphism: (theme) => ({
    background: 'rgba(255, 255, 255, 0.85)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
  }),

  hoverLift: {
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.15)',
    },
  },

  pulseAnimation: (theme) => ({
    position: 'relative',
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: '-10px',
      borderRadius: '50%',
      background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
      opacity: 0.2,
      animation: 'pulse 2s ease-in-out infinite',
    },
    '@keyframes pulse': {
      '0%, 100%': { transform: 'scale(1)', opacity: 0.2 },
      '50%': { transform: 'scale(1.1)', opacity: 0.3 },
    },
  }),

  customScrollbar: (theme) => ({
    '&::-webkit-scrollbar': {
      width: '8px',
      height: '8px',
    },
    '&::-webkit-scrollbar-track': {
      background: '#f1f1f1',
      borderRadius: '10px',
    },
    '&::-webkit-scrollbar-thumb': {
      background: theme.palette.primary.main,
      borderRadius: '10px',
      transition: 'all 0.3s ease',
      '&:hover': {
        background: theme.palette.primary.dark,
      },
    },
  }),

  animatedGradient: (theme) => ({
    background: `linear-gradient(-45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main}, ${adjustColor(theme.palette.primary.main, 30)}, ${adjustColor(theme.palette.secondary.main, 30)})`,
    backgroundSize: '400% 400%',
    animation: 'gradient 15s ease infinite',
    '@keyframes gradient': {
      '0%': { backgroundPosition: '0% 50%' },
      '50%': { backgroundPosition: '100% 50%' },
      '100%': { backgroundPosition: '0% 50%' },
    },
  }),

  gradientBorder: (theme) => ({
    position: 'relative',
    background: '#fff',
    borderRadius: '16px',
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      borderRadius: '16px',
      padding: '2px',
      background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
      mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
      maskComposite: 'exclude',
      WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
      WebkitMaskComposite: 'xor',
    },
  }),

  statusIndicator: (color) => ({
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    backgroundColor: color,
    boxShadow: `0 0 10px ${color}, 0 0 20px ${color}40`,
    animation: 'blink 2s ease-in-out infinite',
    '@keyframes blink': {
      '0%, 100%': { opacity: 1 },
      '50%': { opacity: 0.5 },
    },
  }),

  shimmer: {
    background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s infinite',
    '@keyframes shimmer': {
      '0%': { backgroundPosition: '200% 0' },
      '100%': { backgroundPosition: '-200% 0' },
    },
  },

  floating: {
    animation: 'floating 3s ease-in-out infinite',
    '@keyframes floating': {
      '0%, 100%': { transform: 'translateY(0px)' },
      '50%': { transform: 'translateY(-10px)' },
    },
  },
};

export default createAppTheme;