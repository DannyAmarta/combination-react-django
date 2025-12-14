import React, { useState, useEffect, useRef } from 'react';
import { styled, useTheme } from '@mui/material/styles';
import AxiosInstance from '../AxiosInstance';
import { makeStyles } from "@mui/styles";
import { MessageLeft, MessageRight } from "./ChatMessage.jsx";
import { ChatInput } from "./ChatInput.jsx";
import useMediaQuery from '@mui/material/useMediaQuery';
import ChatModal from './ModalMessage.jsx';
import { useLocation } from 'react-router-dom';
import { Divider } from '@mui/material';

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

const ChatAppContainer = styled('div')(({ theme }) => ({
  '--vertical-padding': '3vh',
  borderRadius: 24,
  display: 'flex',
  height: '80vh',
  width: '80vw',
  flexDirection: 'row',
  justifyContent: 'space-between',
  background: '#e5e7e8',
  boxShadow:
    'rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px',
  [theme.breakpoints.down('md')]: {
    position: 'relative',
    width: '100%',
    height: '100vh',
    flexDirection: 'column',
    fontSize: '0.85rem',
    gap: 0,
  },
}));

const CenterContainer = styled('div')(({ theme }) => ({
  display: 'flex',
  flex: 1,
  gap: '1.5vw',
  flexDirection: 'column',
  height: '100%',
  margin: 'auto 0',
  padding: '3vw 1vw',
  [theme.breakpoints.down('md')]: {
    width: '100%',
    height: '100vh',
  },
}));

const Chat = styled('div')(({ theme }) => ({
  padding: 'var(--vertical-padding) var(--vertical-padding) 1.5vh var(--vertical-padding)',
  display: 'flex',
  flex: 1,
  flexDirection: 'column',
  height: '80%',
  background: '#fff',
  borderRadius: 30,
  [theme.breakpoints.down('md')]: {
    paddingBottom: '70px',
    width: '100%',
    height: '100vh',
  },
}));

const ChatContainer = styled('div')(({ theme }) => ({
  '--space': '1em',
  '--horizontal-space': '2vw',
  display: 'flex',
  flexDirection: 'column',
  width: '26%',
  height: '100%',
  paddingTop: 'var(--vertical-padding)',
  overflow: 'auto',
  borderTopLeftRadius: 24,
  borderBottomLeftRadius: 24,
  zIndex: theme.zIndex.drawer,
  background: theme.palette.primary.main,
  color: getContrastColor(theme.palette.primary.main),
  scrollbarWidth: 'none',
  msOverflowStyle: 'none',
  '&::-webkit-scrollbar': { display: 'none' },
  '& h3': {
    fontSize: '1.2em',
    fontWeight: 500,
    padding: '0.9em var(--horizontal-space)',
    color: getContrastColor(theme.palette.primary.main),
  },
  '& ul': {
    padding: 0,
    margin: 0,
  },
  [theme.breakpoints.down('md')]: {
    width: '100%',
    height: '100vh',
    borderRadius: 28,
  },
}));

const ChatItem = styled('li', {
  shouldForwardProp: (prop) => prop !== 'active',
})(({ theme, active }) => ({
  display: 'flex',
  gap: '1vw',
  width: '100%',
  flex: 1,
  padding: 'var(--space) var(--horizontal-space)',
  listStyle: 'none',
  background: active ? theme.palette.secondary.main : 'transparent',
  color: active ? getContrastColor(theme.palette.secondary.main) : getContrastColor(theme.palette.primary.main),
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: theme.palette.secondary.main,
    color: getContrastColor(theme.palette.secondary.main),
    transform: 'translateX(5px)',
  },
  '& img': {
    height: '3vw',
    width: '3vw',
    borderRadius: '20px',
    objectFit: 'cover',
    transition: 'transform 0.3s ease',
  },
  '&:hover img': {
    transform: 'scale(1.1)',
  },
  '& div': {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  '& span': {
    fontWeight: 500,
    fontSize: '0.8em',
  },
}));

const StyledDivider = styled(Divider)(({ theme }) => ({
  margin: '0 var(--horizontal-space)',
  backgroundColor: getContrastColor(theme.palette.primary.main),
  opacity: 0.3,
}));

const SearchInput = styled('input')(({ theme }) => ({
  margin: '0.5em var(--horizontal-space)',
  padding: '0.5em',
  borderRadius: '8px',
  border: 'none',
  width: 'calc(100% - 4*var(--horizontal-space))',
  backgroundColor: '#fff',
  color: '#000',
  fontSize: '0.9em',
  transition: 'all 0.3s ease',
  '&:focus': {
    outline: `2px solid ${theme.palette.secondary.main}`,
    boxShadow: `0 0 10px ${theme.palette.secondary.main}40`,
  },
  '&::placeholder': {
    color: '#999',
  },
}));

const useStyles = makeStyles(() => ({
  paper: {
    width: "100%",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    borderRadius: '24px 24px 24px 8px',
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.85)',
    backdropFilter: 'blur(8px)',
    boxShadow: '0 15px 40px rgba(0,0,0,0.1)',
  },
  messagesBody: {
    flex: 1,
    overflowY: "auto",
    padding: "1.2rem",
    "&::-webkit-scrollbar": {
      width: "6px"
    },
    "&::-webkit-scrollbar-thumb": {
      backgroundColor: "rgba(0,0,0,0.2)",
      borderRadius: "3px"
    }
  }
}));

const ChatFull = () => {
  const theme = useTheme();
  const location = useLocation();

  const [search, setSearch] = useState('');
  const [activeRoomId, setActiveRoomId] = useState(null);
  const [room, setRoom] = useState([{ 
    id: 1,
    profiles: {
        id: 1,
        exp_id: 1,
        edu_id: 1,
        ava_id: 1,
        firstName: "John",
        lastName: "Doe",
        email: "Theme@gmail.com",
        phone: "+1 234 567 8900",
        location: "New York, USA",
        role: "Senior Software Engineer",
        skill: [1],
        skill_name: ["ActionScript"],
        is_creatted: true
    },
    "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    "profile": 1
  }]);
  const [sortedChat, setSortedChat] = useState([]);
  const [friendEmail, setFriendEmail] = useState('');
  const [modal, setModal] = useState(false);
  const [channelData, setChannelData] = useState([]);
  
  const ws = useRef(null);
  const [wsConnected, setWsConnected] = useState(false);

  const currentUserEmail = localStorage.getItem('email');
  const filteredRooms = room.filter(r => {
    if (!r || !r.profiles) return false;
    const email = r.profiles.email || '';
    if (email.toLowerCase() === currentUserEmail?.toLowerCase()) {
      return false;
    }
    return email.toLowerCase().includes(search.toLowerCase());
  });

  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileView, setMobileView] = useState('list');

  const handleSelectRoom = (id) => {
    setActiveRoomId(id);
    if (isMobile) setMobileView('chat');
  };

  useEffect(() => {
    AxiosInstance.get(`avatar/`)
      .then((res)=>{
        console.log('avatar for chat(setroom)', res.data);
        const validRooms = (res.data || []).filter(room => 
          room && room.profiles && room.profiles.id
        );
        setRoom(validRooms);
      })
      .catch((err) => {
        console.error('Error fetching avatars:', err);
        setRoom([]);
      });
  }, []);

  useEffect(() => {
    const channelIdFromNav = location.state?.channel_id;
    if (!channelIdFromNav) return;

    console.log('📡 Auto-connecting to channel from navigate:', channelIdFromNav);

    const loadChannelById = async () => {
      try {
        const channelRes = await AxiosInstance.get(`channel/${channelIdFromNav}/`);
        console.log('✅ Loaded channel via navigate:', channelRes.data);
        setChannelData(channelRes.data);

        setActiveRoomId(channelRes.data.participants?.find(
          p => p.email !== localStorage.getItem('email')
        )?.id || channelIdFromNav);

        const other = channelRes.data.participants?.find(
          p => p.email !== localStorage.getItem('email')
        );
        if (other) setFriendEmail(other.email);

        const messagesRes = await AxiosInstance.get(`message/`, {
          params: { channel: channelIdFromNav }
        });

        const loadedMessages = messagesRes.data.map(msg => ({
          id: msg.id,
          sender: msg.sender,
          email: msg.sender_email || "Unknown",
          message: msg.message,
          to: msg.to,
          timestamp: msg.timestamp,
          channel: msg.channel,
          channels: {
            photourl: channelRes.data.photourl,
            participants: channelRes.data.participants || []
          }
        }));

        setSortedChat(loadedMessages);
      } catch (err) {
        console.error('❌ Failed to auto-load channel:', err);
      }
    };

    loadChannelById();
  }, [location.state?.channel_id]);

  useEffect(() => {
    if (!channelData || !channelData.id) return;

    if (ws.current) {
      ws.current.close();
    }

    const channelId = channelData.id;
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}/ws/chat/${channelId}/`;
    
    console.log('🔌 Connecting WebSocket to channel:', channelId);
    ws.current = new WebSocket(wsUrl);

    ws.current.onopen = () => {
      console.log('WebSocket Connected to room:', channelId);
      setWsConnected(true);
    };

    ws.current.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (!data || typeof data !== 'object' || !data.message || !data.id) {
          console.warn('Invalid message structure:', data);
          return;
        }
        console.log('WebSocket message received:', data);
        
        const newMessage = {
          id: data.id,
          email: data.email || "",
          message: data.message || "",
          to: data.to || "",
          timestamp: data.timestamp || new Date().toISOString(),
          channel: channelId,
          channels: {
            photourl: channelData.photourl,
            participants: channelData.participants || []
          }
        };
      
        console.log('newMessage setsortedchat', newMessage);
        setSortedChat(prev => {
          const exists = prev.some(msg => msg && msg.id === newMessage.id);
          if (exists) return prev;
          return [...prev, newMessage];
        });
      } catch (err) {
        console.error('Error processing WebSocket message:', err);
      }
    };

    ws.current.onerror = (error) => {
      console.error('WebSocket Error:', error);
      setWsConnected(false);
    };

    ws.current.onclose = () => {
      console.log('WebSocket Disconnected');
      setWsConnected(false);
    };

    return () => {
      if (ws.current) {
        ws.current.close();
      }
    };
  }, [channelData]);

  useEffect(() => {
    if (!activeRoomId) return;

    const selectedRoom = room.find(r => r.profiles?.id === activeRoomId);
    if (!selectedRoom) return;

    const loadChannel = async () => {
      try {
        const channelRes = await AxiosInstance.post('channel/', {
          name: selectedRoom.profiles.email,
          is_group: false,
          participant_ids: [activeRoomId],
          photourl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e..."
        });

        console.log('✅ Channel created/retrieved:', channelRes.data);
        setChannelData(channelRes.data);
        setFriendEmail(selectedRoom.profiles.email);

        const messagesRes = await AxiosInstance.get(`message/`, {
          params: { channel: channelRes.data.id }
        });

        console.log('✅ Loaded messages:', messagesRes.data);

        const loadedMessages = messagesRes.data.map(msg => {
          const senderParticipant = channelRes.data.participants?.find(
            p => p.id === msg.sender
          );
          return {
            id: msg.id,
            sender: msg.sender,
            email: senderParticipant?.email || "Unknown",
            message: msg.message,
            to: msg.to,
            timestamp: msg.timestamp,
            channel: msg.channel,
            channels: {
              photourl: channelRes.data.photourl,
              participants: channelRes.data.participants || []
            }
          };
        });

        setSortedChat(loadedMessages);
      } catch (err) {
        console.error('❌ Error loading channel/messages:', err);
        setFriendEmail(selectedRoom.profiles.email);
        setSortedChat([]);
      }
    };

    loadChannel();
  }, [activeRoomId, room]);

  const messagesEndRef = useRef(null);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [sortedChat]);

  useEffect(() => {
    const validRedChat = sortedChat.filter(msg => msg && msg.message && msg.id);
    const validBlueChat = sortedChat.filter(msg => msg && msg.message && msg.id);
    
    const filterredRed = validRedChat.map(res => {
      const other = res.channels.participants.find(
        p => p.email !== localStorage.getItem('email')
      );
      return {
        ...res,
        otherParticipant: other
      };
    });
    const filterredBlue = validBlueChat.map(res => {
      const other1 = res.channels.participants.find(
        p => p.email === localStorage.getItem('email')
      );
      return {
        ...res,
        otherParticipant: other1
      };
    });
    
    const merged = [...filterredRed, ...filterredBlue];

    const uniqueMessages = Array.from(
      new Map(merged.map(msg => [msg.id, msg])).values()
    );
    
    const sortedUniqueMessages = uniqueMessages.sort((a, b) => {
      const dateA = new Date(a.timestamp.replace(" ", "T"));
      const dateB = new Date(b.timestamp.replace(" ", "T"));
      return dateA - dateB;
    });

    setSortedChat(sortedUniqueMessages);
  }, [friendEmail, activeRoomId]);

  const classes = useStyles();

  return (
    <ChatAppContainer style={{
      flexDirection: isMobile ? 'column' : 'row',
      width: isMobile ? '100%' : '80vw',
      height: isMobile ? '100vh' : '80vh'
    }}>
      <div style={{
        position: 'fixed',
        top: 10,
        right: 10,
        padding: '5px 10px',
        borderRadius: '5px',
        background: wsConnected ? '#4caf50' : '#f44336',
        color: 'white',
        fontSize: '12px',
        zIndex: 9999
      }}>
        {wsConnected ? '● Connected' : '● Disconnected'}
      </div>

      {!isMobile && (
        <>
        <ChatModal
          id={localStorage.getItem('key')}
          modal={modal}
          setModal={setModal}
        />
          <ChatContainer>
            <h3>Direct Message</h3>
            <SearchInput
              type="text"
              placeholder="Search.."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <ul>
               {filteredRooms.map(({ profiles, avatar }, index) => {
                 if (!profiles || !profiles.id) return null;
                 
                 return (
                   <React.Fragment key={profiles.id}>
                     <ChatItem active={activeRoomId === profiles.id} onClick={() => handleSelectRoom(profiles.id)}>
                       <img alt='room-img' src={avatar || 'https://via.placeholder.com/50'} />
                       <div>
                          <span>
                            {profiles?.is_group 
                              ? (profiles?.name === "Public" ? "Public Channel" : (profiles?.name || "Group Chat")) 
                              : profiles?.email || "Unknown"}
                          </span>
                       </div>
                     </ChatItem>
                     {index < filteredRooms.length - 1 && <StyledDivider />}
                   </React.Fragment>
                 );
               })}
            </ul>
          </ChatContainer>

          <CenterContainer>
            <Chat>
              <div className={classes.paper} elevation={2}>
                <div className={classes.messagesBody}>
                  {activeRoomId &&
                    sortedChat
                    .filter(msg => msg && msg.message)
                    .map((msg, i) => {
                      const senderParticipant = msg.channels?.participants?.find(
                        p => p.email === msg.email
                      );

                      const myEmail = localStorage.getItem("email");
                      const isMine = senderParticipant?.email === myEmail;

                      return isMine ? (
                        <MessageRight
                          key={i}
                          message={msg.message}
                          timestamp={msg.timestamp}
                          photoURL={msg.channels?.photourl}
                          displayName={myEmail}
                          setModal={setModal}
                          myid={msg.id}
                        />
                      ) : (
                        <MessageLeft
                          key={i}
                          message={msg.message}
                          timestamp={msg.timestamp}
                          photoURL={msg.channels?.photourl}
                          displayName={senderParticipant?.email || "Unknown"}
                          setModal={setModal}
                          myid={msg.id}
                        />
                      );
                    })}
                  <div ref={messagesEndRef} />
                </div>
                <ChatInput
                  ws={ws}
                  setId={newMsg => {
                    if (!newMsg || !newMsg.message) return;
                    setSortedChat(prev => [...prev, newMsg])
                  }}
                  friend={friendEmail}
                  activeRoomId={activeRoomId}
                />
              </div>
            </Chat>
          </CenterContainer>
        </>
      )}

      {isMobile && mobileView === 'list' && (
        <ChatContainer>
          <h3>Direct Message</h3>
          <SearchInput
            type="text"
            placeholder="Search.."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <ul>
            {filteredRooms.map(({ profiles, avatar }, index) => {
              if (!profiles || !profiles.id) return null;
              
              return (
                <React.Fragment key={profiles.id}>
                  <ChatItem active={activeRoomId === profiles.id} onClick={() => handleSelectRoom(profiles.id)}>
                    <img alt='room-img' src={avatar || 'https://via.placeholder.com/50'} />
                    <div>
                      <span>
                      {profiles?.is_group 
                        ? (profiles?.name === "Public" ? "Public Channel" : (profiles?.name || "Group Chat")) 
                        : profiles?.email || "Unknown"}
                      </span>
                    </div>
                  </ChatItem>
                  {index < filteredRooms.length - 1 && <StyledDivider />}
                </React.Fragment>
              );
            })}
          </ul>
        </ChatContainer>
      )} 

      {isMobile && mobileView === 'chat' && (
        <CenterContainer>
          <Chat>
            <ChatModal
              id={localStorage.getItem('key')}
              modal={modal}
              setModal={setModal}
            />
            <button style={{ marginBottom: '0.5rem' }} onClick={() => setMobileView('list')}>
              ← Back
            </button>
            <div className={classes.paper} elevation={2}>
              <div className={classes.messagesBody}>
                {activeRoomId &&
                  sortedChat
                  .filter(msg => msg && msg.message)
                  .map((msg, i) => {
                      const senderParticipant = msg.channels?.participants?.find(
                        p => p.email === msg.email
                      );

                      const myEmail = localStorage.getItem("email");
                      const isMine = senderParticipant?.email === myEmail;

                      return isMine ? (
                        <MessageRight
                          key={i}
                          message={msg.message}
                          timestamp={msg.timestamp}
                          photoURL={msg.channels?.photourl}
                          displayName={myEmail}
                          setModal={setModal}
                          myid={msg.id}
                        />
                      ) : (
                        <MessageLeft
                          key={i}
                          message={msg.message}
                          timestamp={msg.timestamp}
                          photoURL={msg.channels?.photourl}
                          displayName={senderParticipant?.email || "Unknown"}
                          setModal={setModal}
                          myid={msg.id}
                        />
                      );
                    })}
                <div ref={messagesEndRef} />
              </div>
              <ChatInput
                ws={ws}
                setId={newMsg => {
                  if (!newMsg || !newMsg.message) return;
                  setSortedChat(prev => [...prev, newMsg])
                }}
                friend={friendEmail}
                activeRoomId={activeRoomId}
              />
            </div>
          </Chat>
        </CenterContainer>
      )}
    </ChatAppContainer>
  );
};

export default ChatFull;