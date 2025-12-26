import { useMemo, useEffect, useState } from 'react';
import {
  MaterialReactTable,
  useMaterialReactTable,
} from 'material-react-table';
import {
  Box,
  Button,
  ListItemIcon,
  MenuItem,
  Typography,
  Chip,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { AccountCircle, Send, CheckCircle, Cancel, HourglassEmpty } from '@mui/icons-material';
import { useNavigate } from 'react-router';
import AxiosInstance from '../AxiosInstance';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { adjustColor, commonStyles, getContrastColor } from '../Themes/globalTheme';

const AppointmentList = () => {
  const navigate = useNavigate();
  const [calendar, setCalendar] = useState([]);
  const email = localStorage.getItem('email');
  const theme = useTheme();

  useEffect(() => {
    Promise.all([
      AxiosInstance.get(`calendar/private/${email}/`),
      AxiosInstance.get('calendar/'),
      AxiosInstance.get('avatar/'),
    ])
      .then(([privateRes, publicRes, avatarRes]) => {
        const privateEvents = privateRes.data.map((e) => ({ ...e, source: 'private' }));
        const publicEvents = publicRes.data.map((e) => ({ ...e, source: 'public' }));
        const merged = [...privateEvents, ...publicEvents];

        const avatarMap = {};
        const EmailIdMap = {};
        avatarRes.data.forEach((a) => {
          avatarMap[a.profiles.email] = a.avatar;
          EmailIdMap[a.profiles.email] = a.id;
        });

        const final = merged.map((event) => ({
          ...event,
          avatar: avatarMap[event.email] || 'default_avatar_url.png',
          emailId: EmailIdMap[event.email],
        }));
        setCalendar(final);
      })
      .catch((err) => console.error('Failed fetching calendar data:', err));
  }, [email]);

  const columns = useMemo(
    () => [
      {
        id: 'employee',
        header: 'Employee',
        columns: [
          {
            accessorKey: 'email',
            enableClickToCopy: true,
            filterVariant: 'autocomplete',
            header: 'Email',
            size: 300,
            Cell: ({ renderedCellValue, row }) => (
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '8px 0',
                }}
              >
                <Box
                  sx={{
                    ...commonStyles.pulseAnimation(theme),
                  }}
                >
                  <img
                    alt="avatar"
                    src={row.original.avatar}
                    loading="lazy"
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      objectFit: 'cover',
                      objectPosition: 'center',
                      border: `3px solid white`,
                      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                      position: 'relative',
                      zIndex: 1,
                      transition: 'transform 0.3s ease',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  />
                </Box>
                <Typography sx={{ fontWeight: 500, fontSize: '0.95rem' }}>
                  {renderedCellValue}
                </Typography>
              </Box>
            ),
          },
          {
            accessorKey: 'title',
            id: 'title',
            header: 'Title',
            size: 250,
            Cell: ({ cell }) => (
              <Typography
                sx={{
                  ...commonStyles.gradientText(theme),
                  fontSize: '1rem',
                }}
              >
                {cell.getValue()}
              </Typography>
            ),
          },
        ],
      },
      {
        id: 'id',
        header: 'Job Info',
        columns: [
          {
            accessorKey: 'status',
            filterFn: 'equals',
            header: 'Status',
            filterVariant: 'select',
            size: 200,
            Cell: ({ cell }) => {
              const value = cell.getValue();
              const statusConfig = {
                'On-going': {
                  color: '#8B5CF6',
                  icon: <HourglassEmpty sx={{ fontSize: '1rem' }} />,
                  gradient: 'linear-gradient(135deg, #8B5CF6, #A78BFA)',
                },
                'Completed': {
                  color: '#10B981',
                  icon: <CheckCircle sx={{ fontSize: '1rem' }} />,
                  gradient: 'linear-gradient(135deg, #10B981, #34D399)',
                },
                'Cancelled': {
                  color: '#EF4444',
                  icon: <Cancel sx={{ fontSize: '1rem' }} />,
                  gradient: 'linear-gradient(135deg, #EF4444, #F87171)',
                },
                'Pending': {
                  color: '#F59E0B',
                  icon: <HourglassEmpty sx={{ fontSize: '1rem' }} />,
                  gradient: 'linear-gradient(135deg, #F59E0B, #FBBF24)',
                },
              };
              const config = statusConfig[value] || statusConfig['Pending'];
              
              return (
                <Chip
                  icon={config.icon}
                  label={value}
                  sx={{
                    background: config.gradient,
                    color: '#fff',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    padding: '4px 8px',
                    height: 'auto',
                    boxShadow: `0 4px 12px ${config.color}40`,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: `0 6px 20px ${config.color}60`,
                    },
                    '& .MuiChip-icon': {
                      color: '#fff',
                      marginLeft: '8px',
                    },
                  }}
                />
              );
            },
          },
          {
            accessorFn: (row) => new Date(row.start),
            id: 'startDate',
            header: 'Start Date',
            filterVariant: 'date',
            filterFn: 'lessThan',
            sortingFn: 'datetime',
            Cell: ({ cell }) => (
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2px',
                }}
              >
                <Typography sx={{ fontWeight: 600, fontSize: '0.95rem' }}>
                  {cell.getValue()?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </Typography>
                <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
                  {cell.getValue()?.toLocaleDateString('en-US', { year: 'numeric' })}
                </Typography>
              </Box>
            ),
          },
          {
            accessorFn: (row) => new Date(row.end),
            id: 'deadline',
            header: 'Deadline',
            filterVariant: 'date',
            filterFn: 'lessThan',
            sortingFn: 'datetime',
            Cell: ({ cell }) => (
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2px',
                }}
              >
                <Typography sx={{ fontWeight: 600, fontSize: '0.95rem' }}>
                  {cell.getValue()?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </Typography>
                <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
                  {cell.getValue()?.toLocaleDateString('en-US', { year: 'numeric' })}
                </Typography>
              </Box>
            ),
          },
        ],
      },
    ],
    [theme]
  );

  const lightBg = adjustColor(theme.palette.primary.main, 85);
  const contrastColor = getContrastColor(theme.palette.primary.main);

  const table = useMaterialReactTable({
    columns,
    data: calendar,
    enableColumnFilterModes: true,
    enableColumnOrdering: true,
    enableGrouping: true,
    enableColumnPinning: true,
    enableFacetedValues: true,
    enableRowActions: true,
    enableRowSelection: true,
    initialState: {
      showColumnFilters: true,
      showGlobalFilter: true,
      columnPinning: {
        left: ['mrt-row-expand', 'mrt-row-select'],
        right: ['mrt-row-actions'],
      },
    },
    paginationDisplayMode: 'pages',
    positionToolbarAlertBanner: 'bottom',

    muiTopToolbarProps: {
      sx: {
        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${adjustColor(theme.palette.primary.main, 20)} 100%)`,
        color: contrastColor,
        borderTopLeftRadius: '16px',
        borderTopRightRadius: '16px',
        padding: '20px',
        boxShadow: `0 4px 20px ${theme.palette.primary.main}30`,
        '& .MuiIconButton-root': {
          color: `${contrastColor} !important`,
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: `${contrastColor}25`,
            transform: 'scale(1.1)',
          },
        },
        '& .MuiButton-root': {
          color: `${contrastColor} !important`,
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: `${contrastColor}25`,
            transform: 'translateY(-2px)',
          },
        },
        '& .MuiTextField-root': {
          '& .MuiOutlinedInput-root': {
            color: `${contrastColor} !important`,
            backgroundColor: `${contrastColor}15`,
            backdropFilter: 'blur(10px)',
            borderRadius: '12px',
            transition: 'all 0.3s ease',
            '& fieldset': {
              borderColor: `${contrastColor}30`,
              borderWidth: '2px',
            },
            '&:hover': {
              backgroundColor: `${contrastColor}20`,
              transform: 'translateY(-2px)',
              '& fieldset': {
                borderColor: `${contrastColor}50`,
              },
            },
            '&.Mui-focused': {
              backgroundColor: `${contrastColor}25`,
              '& fieldset': {
                borderColor: `${contrastColor} !important`,
                borderWidth: '2px',
              },
            },
          },
          '& .MuiInputBase-input': {
            color: `${contrastColor} !important`,
            '&::placeholder': {
              color: `${contrastColor}70 !important`,
              opacity: 1,
            },
          },
          '& .MuiInputLabel-root': {
            color: `${contrastColor}80 !important`,
            fontWeight: 500,
            '&.Mui-focused': {
              color: `${contrastColor} !important`,
            },
          },
          '& .MuiSvgIcon-root': {
            color: `${contrastColor} !important`,
          },
        },
      },
    },

    muiBottomToolbarProps: {
      sx: {
        background: `linear-gradient(135deg, ${adjustColor(theme.palette.primary.main, 20)} 0%, ${theme.palette.primary.main} 100%)`,
        borderBottomLeftRadius: '16px',
        borderBottomRightRadius: '16px',
        padding: '16px 20px',
        boxShadow: `0 -4px 20px ${theme.palette.primary.main}30`,
        '& *': {
          color: `${contrastColor} !important`,
        },
        '& .MuiIconButton-root': {
          color: `${contrastColor} !important`,
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: `${contrastColor}25`,
            transform: 'scale(1.1)',
          },
          '&.Mui-disabled': {
            color: `${contrastColor}30 !important`,
          },
        },
        '& .MuiInputBase-root': {
          backgroundColor: `${contrastColor}15`,
          color: `${contrastColor} !important`,
          borderRadius: '8px',
          border: `2px solid ${contrastColor}30`,
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: `${contrastColor}20`,
            borderColor: `${contrastColor}50`,
          },
        },
      },
    },

    muiSearchTextFieldProps: {
      placeholder: '🔍 Search anything...',
      size: 'medium',
      variant: 'outlined',
      sx: {
        minWidth: '350px',
        '& .MuiOutlinedInput-root': {
          color: `${contrastColor} !important`,
          backgroundColor: `${contrastColor}15`,
          backdropFilter: 'blur(10px)',
          borderRadius: '12px',
          fontSize: '1rem',
          transition: 'all 0.3s ease',
          '& fieldset': {
            borderColor: `${contrastColor}40`,
            borderWidth: '2px',
          },
          '&:hover': {
            backgroundColor: `${contrastColor}20`,
            transform: 'translateY(-2px)',
            boxShadow: `0 8px 20px ${theme.palette.primary.main}40`,
            '& fieldset': {
              borderColor: `${contrastColor}60`,
            },
          },
          '&.Mui-focused': {
            backgroundColor: `${contrastColor}25`,
            transform: 'translateY(-2px)',
            boxShadow: `0 8px 20px ${theme.palette.primary.main}40`,
            '& fieldset': {
              borderColor: `${contrastColor} !important`,
              borderWidth: '2px',
            },
          },
          '& input': {
            color: `${contrastColor} !important`,
            fontWeight: 500,
            '&::placeholder': {
              color: `${contrastColor}70 !important`,
              opacity: 1,
            },
          },
        },
        '& .MuiSvgIcon-root': {
          color: `${contrastColor} !important`,
        },
      },
    },

    muiFilterTextFieldProps: {
      sx: {
        '& .MuiOutlinedInput-root': {
          color: `${contrastColor} !important`,
          backgroundColor: `${contrastColor}15`,
          borderRadius: '10px',
          transition: 'all 0.3s ease',
          '& fieldset': {
            borderColor: `${contrastColor}40`,
          },
          '&:hover': {
            backgroundColor: `${contrastColor}20`,
            '& fieldset': {
              borderColor: `${contrastColor}60`,
            },
          },
          '&.Mui-focused fieldset': {
            borderColor: `${contrastColor} !important`,
          },
        },
        '& .MuiInputBase-input': {
          color: `${contrastColor} !important`,
          '&::placeholder': {
            color: `${contrastColor}70 !important`,
          },
        },
        '& .MuiInputLabel-root': {
          color: `${contrastColor}80 !important`,
          '&.Mui-focused': {
            color: `${contrastColor} !important`,
          },
        },
        '& .MuiSvgIcon-root': {
          color: `${contrastColor} !important`,
        },
      },
    },

    muiTableContainerProps: {
      sx: {
        maxHeight: 'calc(100vh - 200px)',
        ...commonStyles.customScrollbar(theme),
      },
    },

    muiTablePaperProps: {
      elevation: 0,
      sx: {
        borderRadius: '16px',
        overflow: 'hidden',
        background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)',
        border: 'none',
      },
    },

    muiTableBodyCellProps: {
      sx: {
        borderBottom: '1px solid #f0f0f0',
        padding: '16px',
        transition: 'all 0.2s ease',
      },
    },

    muiTableBodyRowProps: {
      sx: {
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        '&:hover': {
          backgroundColor: `${theme.palette.primary.main}08`,
          '& td': {
            borderBottomColor: `${theme.palette.primary.main}30`,
          },
        },
      },
    },

    muiTableHeadCellProps: {
      sx: {
        background: `linear-gradient(135deg, ${theme.palette.primary.main}15 0%, ${theme.palette.primary.main}08 100%)`,
        fontWeight: 700,
        fontSize: '0.875rem',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        color: theme.palette.primary.main,
        borderBottom: `3px solid ${theme.palette.primary.main}`,
        padding: '18px 16px',
      },
    },

    renderDetailPanel: ({ row }) => (
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          padding: '3rem',
          background: `linear-gradient(135deg, ${theme.palette.primary.main}10 0%, ${theme.palette.secondary.main}10 100%)`,
          borderRadius: '16px',
          margin: '1rem',
          boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.05)',
        }}
      >
        <Box
          sx={{
            ...commonStyles.pulseAnimation(theme),
          }}
        >
          <img
            alt="avatar"
            src={row.original.avatar}
            loading="lazy"
            style={{
              width: 220,
              height: 220,
              borderRadius: '50%',
              objectFit: 'cover',
              boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
              border: '6px solid white',
              position: 'relative',
              zIndex: 1,
            }}
          />
        </Box>
        <Box sx={{ textAlign: 'center', maxWidth: '500px' }}>
          <Typography
            variant="h5"
            sx={{
              mb: 2,
              fontWeight: 600,
              color: theme.palette.text.secondary,
            }}
          >
            Signature Catch Phrase:
          </Typography>
          <Typography
            variant="h3"
            sx={{
              ...commonStyles.gradientText(theme),
              fontStyle: 'italic',
              lineHeight: 1.4,
            }}
          >
            &quot;{row.original.signatureCatchPhrase}&quot;
          </Typography>
        </Box>
      </Box>
    ),

    renderRowActionMenuItems: ({ row, closeMenu }) => [
      <MenuItem
        key={0}
        onClick={() => {
          navigate(`/home/${row.original.email}`);
          closeMenu();
        }}
        sx={{
          m: 0,
          padding: '12px 20px',
          borderRadius: '8px',
          margin: '4px',
          transition: 'all 0.3s ease',
          '&:hover': {
            background: `linear-gradient(135deg, ${theme.palette.primary.main}20, ${theme.palette.primary.main}10)`,
            transform: 'translateX(8px)',
          },
        }}
      >
        <ListItemIcon>
          <AccountCircle sx={{ color: theme.palette.primary.main }} />
        </ListItemIcon>
        <Typography sx={{ fontWeight: 500 }}>View Profile</Typography>
      </MenuItem>,
      <MenuItem
        key={1}
        onClick={() => {
          navigate('/forum', { state: { channel_id: row.original.emailId } });
          closeMenu();
        }}
        sx={{
          m: 0,
          padding: '12px 20px',
          borderRadius: '8px',
          margin: '4px',
          transition: 'all 0.3s ease',
          '&:hover': {
            background: `linear-gradient(135deg, ${theme.palette.secondary.main}20, ${theme.palette.secondary.main}10)`,
            transform: 'translateX(8px)',
          },
        }}
      >
        <ListItemIcon>
          <Send sx={{ color: theme.palette.secondary.main }} />
        </ListItemIcon>
        <Typography sx={{ fontWeight: 500 }}>Send Chat</Typography>
      </MenuItem>,
    ],

    renderToolbarAlertBannerContent: ({ table }) => {
      const selectedRows = table.getSelectedRowModel().flatRows;
      return (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '1rem 1.5rem',
            background: `linear-gradient(135deg, ${theme.palette.secondary.main}25, ${theme.palette.secondary.main}15)`,
            borderRadius: '12px',
            boxShadow: `0 4px 12px ${theme.palette.secondary.main}30`,
          }}
        >
          <Typography variant="body1" sx={{ fontWeight: 700 }}>
            ✨ {selectedRows.length} row(s) selected
          </Typography>
          <Button
            variant="outlined"
            onClick={() => table.resetRowSelection()}
            sx={{
              borderColor: theme.palette.secondary.main,
              color: theme.palette.secondary.main,
              fontWeight: 600,
              borderWidth: '2px',
              borderRadius: '8px',
              transition: 'all 0.3s ease',
              '&:hover': {
                backgroundColor: theme.palette.secondary.main,
                color: 'white',
                transform: 'translateY(-2px)',
                boxShadow: `0 6px 16px ${theme.palette.secondary.main}40`,
              },
            }}
          >
            Clear Selection
          </Button>
          <Button
            variant="contained"
            color="error"
            disabled={selectedRows.length === 0}
            sx={{
              fontWeight: 600,
              borderRadius: '8px',
              boxShadow: '0 4px 12px rgba(239, 68, 68, 0.4)',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 20px rgba(239, 68, 68, 0.5)',
              },
            }}
            onClick={() => {
              selectedRows.forEach((row) => {
                const id = row.original.id;
                if (row.original.email === 'example@example.com') {
                  AxiosInstance.delete(`calendar/${id}/`).then(() => navigate('/schedule'));
                } else if (row.original.email === email) {
                  AxiosInstance.delete(`calendar/private/${email}/${id}/`).then(() => navigate('/schedule'));
                }
              });
            }}
          >
            🗑️ DELETE APPOINTMENT
          </Button>
        </Box>
      );
    },
  });

  return <MaterialReactTable table={table} />;
};

const AppointmentListWithLocalizationProvider = () => (
  <LocalizationProvider dateAdapter={AdapterDayjs}>
    <AppointmentList />
  </LocalizationProvider>
);

export default AppointmentListWithLocalizationProvider;
