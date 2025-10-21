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
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { AccountCircle, Send } from '@mui/icons-material';
import { useNavigate } from 'react-router';
import AxiosInstance from '../AxiosInstance';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';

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

// ✅ Function to lighten/darken color for better layering
const adjustColor = (hexColor, percent) => {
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
              <Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <img
                  alt="avatar"
                  src={row.original.avatar}
                  loading="lazy"
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: '50%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                  }}
                />
                <span>{renderedCellValue}</span>
              </Box>
            ),
          },
          {
            accessorKey: 'title',
            id: 'title',
            header: 'Title',
            size: 250,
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
              const bgColor =
                value === 'On-going' ? 'blueviolet' :
                value === 'Completed' ? 'green' :
                value === 'Cancelled' ? 'red' : 'gray';
              return (
                <Box
                  component="span"
                  sx={{
                    backgroundColor: bgColor,
                    borderRadius: '0.25rem',
                    color: '#fff',
                    maxWidth: '9ch',
                    p: '0.25rem',
                  }}
                >
                  {value}
                </Box>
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
            Cell: ({ cell }) => cell.getValue()?.toLocaleDateString(),
            Header: ({ column }) => <em>{column.columnDef.header}</em>,
          },
          {
            accessorFn: (row) => new Date(row.end),
            id: 'deadline',
            header: 'Deadline',
            filterVariant: 'date',
            filterFn: 'lessThan',
            sortingFn: 'datetime',
            Cell: ({ cell }) => cell.getValue()?.toLocaleDateString(),
            Header: ({ column }) => <em>{column.columnDef.header}</em>,
          },
        ],
      },
    ],
    []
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

    // 🎨 TOP TOOLBAR - COMPLETE STYLING
    muiTopToolbarProps: {
      sx: {
        backgroundColor: theme.palette.primary.main,
        color: contrastColor,
        borderTopLeftRadius: '12px',
        borderTopRightRadius: '12px',
        padding: '16px',
        '& .MuiIconButton-root': {
          color: `${contrastColor} !important`,
          '&:hover': {
            backgroundColor: `${contrastColor}20`,
          },
        },
        '& .MuiButton-root': {
          color: `${contrastColor} !important`,
          '&:hover': {
            backgroundColor: `${contrastColor}20`,
          },
        },
        '& .MuiTextField-root': {
          '& .MuiOutlinedInput-root': {
            color: `${contrastColor} !important`,
            backgroundColor: lightBg,
            '& fieldset': {
              borderColor: `${contrastColor}40`,
            },
            '&:hover fieldset': {
              borderColor: `${contrastColor}60`,
            },
            '&.Mui-focused fieldset': {
              borderColor: `${contrastColor} !important`,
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

    // 🎨 BOTTOM TOOLBAR - PAGINATION STYLING
    muiBottomToolbarProps: {
      sx: {
        backgroundColor: theme.palette.primary.main,
        borderBottomLeftRadius: '12px',
        borderBottomRightRadius: '12px',
        padding: '12px 16px',
        '& *': {
          color: `${contrastColor} !important`,
        },
        '& .MuiTablePagination-root': {
          color: `${contrastColor} !important`,
        },
        '& .MuiIconButton-root': {
          color: `${contrastColor} !important`,
          '&:hover': {
            backgroundColor: `${contrastColor}20`,
          },
          '&.Mui-disabled': {
            color: `${contrastColor}30 !important`,
          },
        },
        '& .MuiInputBase-root': {
          backgroundColor: lightBg,
          color: `${contrastColor} !important`,
          borderRadius: '6px',
          border: `1px solid ${contrastColor}30`,
          '&:hover': {
            backgroundColor: adjustColor(theme.palette.primary.main, 90),
          },
        },
        '& .MuiSelect-select': {
          color: `${contrastColor} !important`,
        },
        '& .MuiSelect-icon': {
          color: `${contrastColor} !important`,
        },
      },
    },

    // 🎨 GLOBAL SEARCH TEXTFIELD
    muiSearchTextFieldProps: {
      placeholder: 'Search...',
      size: 'small',
      variant: 'outlined',
      sx: {
        minWidth: '300px',
        '& .MuiOutlinedInput-root': {
          color: `${contrastColor} !important`,
          backgroundColor: lightBg,
          borderRadius: '8px',
          '& fieldset': {
            borderColor: `${contrastColor}50`,
            borderWidth: '2px',
          },
          '&:hover fieldset': {
            borderColor: `${contrastColor}70`,
          },
          '&.Mui-focused fieldset': {
            borderColor: `${contrastColor} !important`,
            borderWidth: '2px',
          },
          '& input': {
            color: `${contrastColor} !important`,
            '&::placeholder': {
              color: `${contrastColor}60 !important`,
              opacity: 1,
            },
          },
        },
        '& .MuiSvgIcon-root': {
          color: `${contrastColor} !important`,
        },
      },
    },

    // 🎨 COLUMN FILTER TEXTFIELDS
    muiFilterTextFieldProps: {
      sx: {
        '& .MuiOutlinedInput-root': {
          color: `${contrastColor} !important`,
          backgroundColor: lightBg,
          borderRadius: '6px',
          '& fieldset': {
            borderColor: `${contrastColor}40`,
          },
          '&:hover fieldset': {
            borderColor: `${contrastColor}60`,
          },
          '&.Mui-focused fieldset': {
            borderColor: `${contrastColor} !important`,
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
          '&.Mui-focused': {
            color: `${contrastColor} !important`,
          },
        },
        '& .MuiSvgIcon-root': {
          color: `${contrastColor} !important`,
        },
      },
    },

    // 🎨 TABLE PAPER WRAPPER
    muiTablePaperProps: {
      elevation: 0,
      sx: {
        border: `3px solid ${theme.palette.primary.main}`,
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
      },
    },

    // 🎨 TABLE BODY
    muiTableBodyCellProps: {
      sx: {
        borderBottom: '1px solid #e0e0e0',
      },
    },

    muiTableBodyRowProps: {
      sx: {
        '&:hover': {
          backgroundColor: `${theme.palette.primary.main}10`,
          transition: 'background-color 0.2s ease',
        },
      },
    },

    muiTableHeadCellProps: {
      sx: {
        backgroundColor: `${theme.palette.primary.main}12`,
        fontWeight: 700,
        fontSize: '0.875rem',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
      },
    },

    renderDetailPanel: ({ row }) => (
      <Box
        sx={{
          alignItems: 'center',
          display: 'flex',
          justifyContent: 'space-around',
          maxWidth: '1000px',
          width: '100%',
          padding: '2rem',
          backgroundColor: `${theme.palette.primary.main}08`,
          borderRadius: '8px',
          margin: '1rem',
        }}
      >
        <img
          alt="avatar"
          src={row.original.avatar}
          loading="lazy"
          style={{
            width: 200,
            height: 200,
            borderRadius: '50%',
            objectFit: 'cover',
            boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
          }}
        />
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>
            Signature Catch Phrase:
          </Typography>
          <Typography variant="h2" sx={{ fontStyle: 'italic', color: theme.palette.primary.main }}>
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
          '&:hover': {
            backgroundColor: `${theme.palette.primary.main}15`,
          },
        }}
      >
        <ListItemIcon>
          <AccountCircle />
        </ListItemIcon>
        View Profile
      </MenuItem>,
      <MenuItem
        key={1}
        onClick={() => {
          navigate('/forum', { state: { channel_id: row.original.emailId } });
          closeMenu();
        }}
        sx={{
          m: 0,
          '&:hover': {
            backgroundColor: `${theme.palette.primary.main}15`,
          },
        }}
      >
        <ListItemIcon>
          <Send />
        </ListItemIcon>
        Send Chat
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
            padding: '0.75rem 1rem',
            backgroundColor: `${theme.palette.secondary.main}15`,
            borderRadius: '8px',
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {selectedRows.length} row(s) selected
          </Typography>
          <Button
            variant="outlined"
            onClick={() => table.resetRowSelection()}
            sx={{
              borderColor: theme.palette.secondary.main,
              color: theme.palette.secondary.main,
              '&:hover': {
                backgroundColor: `${theme.palette.secondary.main}15`,
                borderColor: theme.palette.secondary.main,
              },
            }}
          >
            Clear Selection
          </Button>
          <Button
            variant="contained"
            color="error"
            disabled={selectedRows.length === 0}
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
            DELETE APPOINTMENT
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