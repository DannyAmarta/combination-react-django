import { useMemo, useEffect, useState } from 'react';

//MRT Imports
import {
  MaterialReactTable,
  useMaterialReactTable,
  MRT_GlobalFilterTextField,
  MRT_ToggleFiltersButton,
} from 'material-react-table';

//Material UI Imports
import {
  Box,
  Button,
  ListItemIcon,
  MenuItem,
  Typography,
  lighten,
} from '@mui/material';

//Icons Imports
import { useTheme } from '@mui/material/styles';
import { AccountCircle, Send } from '@mui/icons-material';
import { useNavigate } from 'react-router';
import AxiosInstance from '../AxiosInstance';

//Date Picker Imports
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';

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
        console.log('fetch private calendardata', privateRes.data);
        console.log('fetch public calendardata', publicRes.data);
        console.log('fetch avatar', avatarRes.data);

        const privateEvents = privateRes.data.map((e) => ({
          ...e,
          source: 'private',
        }));
        const publicEvents = publicRes.data.map((e) => ({
          ...e,
          source: 'public',
        }));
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
        console.log('final data(calendar)', final);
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
                }}
              >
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
                value === 'On-going'
                  ? 'blueviolet'
                  : value === 'Completed'
                  ? 'green'
                  : value === 'Cancelled'
                  ? 'red'
                  : 'gray';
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
            muiFilterTextFieldProps: {
              sx: {
                minWidth: '250px',
              },
            },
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
            muiFilterTextFieldProps: {
              sx: {
                minWidth: '250px',
              },
            },
          },
        ],
      },
    ],
    []
  );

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

    // ✅ TOP TOOLBAR STYLING
    muiTopToolbarProps: {
      sx: {
        backgroundColor: theme.palette.primary.main,
        color: theme.palette.primary.contrastText,
        // Target all buttons in toolbar
        '& .MuiIconButton-root': {
          color: theme.palette.primary.contrastText,
        },
        '& .MuiButton-root': {
          color: theme.palette.primary.contrastText,
        },
      },
    },

    // ✅ BOTTOM TOOLBAR (PAGINATION) STYLING
    muiBottomToolbarProps: {
      sx: {
        backgroundColor: theme.palette.primary.main,
        color: theme.palette.primary.contrastText,
        '& .MuiTablePagination-root': {
          color: theme.palette.primary.contrastText,
        },
        '& .MuiIconButton-root': {
          color: theme.palette.primary.contrastText,
        },
        '& .MuiSelect-select': {
          color: theme.palette.primary.contrastText,
        },
        '& .MuiSvgIcon-root': {
          color: theme.palette.primary.contrastText,
        },
        '& .MuiTablePagination-displayedRows': {
          color: theme.palette.primary.contrastText,
        },
        '& .MuiTablePagination-selectLabel': {
          color: theme.palette.primary.contrastText,
        },
      },
    },

    // ✅ GLOBAL SEARCH TEXTFIELD STYLING
    muiSearchTextFieldProps: {
      size: 'small',
      variant: 'outlined',
      sx: {
        '& .MuiOutlinedInput-root': {
          color: theme.palette.primary.contrastText,
          '& fieldset': {
            borderColor: theme.palette.primary.contrastText,
          },
          '&:hover fieldset': {
            borderColor: theme.palette.primary.contrastText,
          },
          '&.Mui-focused fieldset': {
            borderColor: theme.palette.primary.contrastText,
          },
        },
        '& .MuiInputBase-input': {
          color: theme.palette.primary.contrastText,
        },
        '& .MuiSvgIcon-root': {
          color: theme.palette.primary.contrastText,
        },
      },
    },

    // ✅ TABLE CONTAINER STYLING
    muiTableContainerProps: {
      sx: {
        border: `3px solid ${theme.palette.primary.main}`,
        borderRadius: '12px',
        overflow: 'hidden',
      },
    },

    // ✅ TABLE BODY STYLING
    muiTableBodyCellProps: {
      sx: {
        borderBottom: '1px solid #ccc',
        '@media (max-width: 600px)': {
          display: 'block',
          width: '100%',
          padding: '6px 10px',
          borderBottom: '1px solid #eee',
          '&:last-of-type': {
            borderBottom: 'none',
          },
        },
      },
    },

    muiTableBodyRowProps: {
      sx: {
        '@media (max-width: 600px)': {
          display: 'block',
          border: '1px solid #ddd',
          borderRadius: '12px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
          marginBottom: '12px',
          padding: '8px',
          backgroundColor: '#fff',
        },
      },
    },

    muiTableHeadCellProps: {
      sx: {
        '@media (max-width: 600px)': {
          display: 'none',
        },
      },
    },

    renderDetailPanel: ({ row }) => (
      <Box
        sx={{
          alignItems: 'center',
          display: 'flex',
          justifyContent: 'space-around',
          left: '30px',
          maxWidth: '1000px',
          position: 'sticky',
          width: '100%',
        }}
      >
        <img
          alt="avatar"
          height={200}
          src={row.original.avatar}
          loading="lazy"
          style={{
            width: 200,
            height: 200,
            borderRadius: '50%',
            objectFit: 'cover',
            aspectRatio: '1 / 1',
          }}
        />
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h4">Signature Catch Phrase:</Typography>
          <Typography variant="h1">
            &quot;{row.original.signatureCatchPhrase}&quot;
          </Typography>
        </Box>
      </Box>
    ),

    renderRowActionMenuItems: ({ row, closeMenu }) => [
      <MenuItem
        key={0}
        onClick={() => {
          const rowData = row.original;
          console.log('Row data:', rowData);
          navigate(`/home/${rowData.email}`);
        }}
        sx={{ m: 0 }}
      >
        <ListItemIcon>
          <AccountCircle />
        </ListItemIcon>
        View Profile
      </MenuItem>,
      <MenuItem
        key={1}
        onClick={() => {
          const rowData = row.original;
          console.log('Row data:', rowData);
          navigate('/forum', { state: { channel_id: rowData.emailId } });
        }}
        sx={{ m: 0 }}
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
          sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}
          marginLeft="20px"
        >
          <Typography variant="body2">
            {selectedRows.length} row(s) selected
          </Typography>

          <Button
            color="secondary"
            variant="outlined"
            onClick={() => table.resetRowSelection()}
          >
            Clear Selection
          </Button>

          <Button
            variant="contained"
            color="error"
            disabled={selectedRows.length === 0}
            onClick={() => {
              console.log('Custom Action clicked! (message data)', selectedRows);
              selectedRows.forEach((row) => {
                console.log('Review email:', row.original.email);
                const id = row.original.id;
                if (row.original.email === 'example@example.com') {
                  AxiosInstance.delete(`calendar/${id}/`).then((res) => {
                    console.log('delete', res.data);
                    navigate('/schedule');
                  });
                } else if (row.original.email === email) {
                  AxiosInstance.delete(`calendar/private/${email}/${id}/`).then(
                    (res) => {
                      console.log('delete private', res.data);
                      navigate('/schedule');
                    }
                  );
                } else {
                  console.log('row.original.email', row.original.email);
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
    <style>{`
      @media (max-width: 820px) {
        .MuiTableContainer-root {
          padding-bottom: 70px !important;
        }

        nav {
          position: fixed !important;
          bottom: 0;
          left: 0;
          z-index: 9999 !important;
        }

        html, body {
          overflow-x: hidden;
          overflow-y: auto;
        }
      }
    `}</style>
  </LocalizationProvider>
);

export default AppointmentListWithLocalizationProvider;