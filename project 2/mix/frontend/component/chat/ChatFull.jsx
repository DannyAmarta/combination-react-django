import React, { useState, useEffect, useRef } from 'react';
import { styled, useTheme } from '@mui/material/styles';
import AxiosInstance from '../AxiosInstance';
import { MessageLeft, MessageRight } from "./ChatMessage.jsx";
import { ChatInput } from "./ChatInput.jsx";
import useMediaQuery from '@mui/material/useMediaQuery';
import ChatModal from './ModalMessage.jsx';
import { useLocation } from 'react-router-dom';
import { Divider, Box, Typography } from '@mui/material';
import { getContrastColor, commonStyles, adjustColor } from '../Themes/globalTheme';

const ChatAppContainer = styled('div')(({ theme }) => ({
  '--vertical-padding': '3vh',
  borderRadius: 24,
  display: 'flex',
  height: '80vh',
  width: '80vw',
  flexDirection: 'row',
  justifyContent: 'space-between',
  background: `linear-gradient(135deg, ${adjustColor(theme.palette.primary.main, 90)}, ${adjustColor(theme.palette.secondary.main, 90)})`,
  boxShadow: `0 20px 60px ${theme.palette.primary.main}30, 0 8px 16px rgba(0,0,0,0.15)`,
  transition: 'all 0.3s ease',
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
  background: 'linear-gradient(145deg, rgba(255,255,255,0.95) 0%, rgba(248,249,250,0.9) 100%)',
  backdropFilter: 'blur(20px)',
  borderRadius: 30,
  boxShadow: '0 20px 60px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.8)',
  border: '1px solid rgba(255,255,255,0.3)',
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
  background: `linear-gradient(135deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.15) 100%)`,
  backdropFilter: 'blur(30px)',
  color: theme.palette.text.primary,
  boxShadow: `inset 0 1px 0 rgba(255,255,255,0.4), 4px 0 30px rgba(0,0,0,0.1), 0 0 0 1px rgba(255,255,255,0.2)`,
  border: `1px solid rgba(255,255,255,0.3)`,
  ...commonStyles.customScrollbar(theme),
  '& h3': {
    fontSize: '1.3em',
    fontWeight: 700,
    padding: '0.9em var(--horizontal-space)',
    color: theme.palette.text.primary,
    textShadow: '0 2px 8px rgba(0,0,0,0.1)',
    letterSpacing: '0.5px',
    background: `linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0.2))`,
    backdropFilter: 'blur(10px)',
    marginBottom: '0.5em',
    borderRadius: '12px',
    marginLeft: 'var(--horizontal-space)',
    marginRight: 'var(--horizontal-space)',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.5)',
    border: '1px solid rgba(255,255,255,0.4)',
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
  background: active 
    ? `linear-gradient(135deg, ${theme.palette.primary.main}20, ${theme.palette.primary.main}10)` 
    : 'rgba(255, 255, 255, 0.15)',
  backdropFilter: 'blur(10px)',
  color: theme.palette.text.primary,
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  borderRadius: '12px',
  margin: '4px 8px',
  border: active ? `2px solid ${theme.palette.primary.main}40` : '1px solid rgba(255,255,255,0.3)',
  boxShadow: active 
    ? `0 6px 20px ${theme.palette.primary.main}30, inset 0 1px 0 rgba(255,255,255,0.5)` 
    : '0 2px 8px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.4)',
  '&:hover': {
    background: `linear-gradient(135deg, ${theme.palette.secondary.main}25, ${theme.palette.secondary.main}15)`,
    color: theme.palette.text.primary,
    transform: 'translateX(8px)',
    boxShadow: `0 8px 24px ${theme.palette.secondary.main}40, inset 0 1px 0 rgba(255,255,255,0.6)`,
    border: `2px solid ${theme.palette.secondary.main}50`,
  },
  '& img': {
    height: '3vw',
    width: '3vw',
    minWidth: '40px',
    minHeight: '40px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '3px solid rgba(255,255,255,0.6)',
    boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
    transition: 'all 0.3s ease',
    position: 'relative',
    zIndex: 1,
  },
  '&:hover img': {
    transform: 'scale(1.15)',
    border: '3px solid rgba(255,255,255,0.9)',
    boxShadow: `0 6px 24px ${theme.palette.secondary.main}60`,
  },
  '& div': {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    zIndex: 2,
  },
  '& span': {
    fontWeight: 600,
    fontSize: '0.9em',
    color: theme.palette.text.primary,
    textShadow: '0 1px 3px rgba(255,255,255,0.8)',
  },
}));

const StyledDivider = styled(Divider)(({ theme }) => ({
  margin: '8px var(--horizontal-space)',
  backgroundColor: 'rgba(255,255,255,0.3)',
  opacity: 0.6,
}));

const SearchInput = styled('input')(({ theme }) => ({
  margin: '0.8em var(--horizontal-space)',
  padding: '0.7em 1em',
  borderRadius: '12px',
  border: `2px solid rgba(255,255,255,0.5)`,
  width: 'calc(100% - 4*var(--horizontal-space))',
  background: `linear-gradient(135deg, rgba(255,255,255,0.95), rgba(255,255,255,0.85))`,
  backdropFilter: 'blur(10px)',
  color: theme.palette.text.primary,
  fontSize: '0.95em',
  fontWeight: 500,
  transition: 'all 0.3s ease',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.6)',
  '&:focus': {
    outline: 'none',
    border: `2px solid ${theme.palette.primary.main}`,
    boxShadow: `0 8px 24px ${theme.palette.primary.main}40, inset 0 1px 0 rgba(255,255,255,0.8)`,
    transform: 'translateY(-2px)',
    background: `linear-gradient(135deg, #ffffff, rgba(255,255,255,0.95))`,
  },
  '&::placeholder': {
    color: theme.palette.text.secondary,
    fontWeight: 400,
  },
}));

const MessagesPaper = styled(Box)(({ theme }) => ({
  width: "100%",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  borderRadius: '24px',
  overflow: 'hidden',
  background: 'linear-gradient(145deg, rgba(255,255,255,0.98) 0%, rgba(248,249,250,0.95) 100%)',
  backdropFilter: 'blur(20px)',
  boxShadow: '0 20px 60px rgba(0,0,0,0.15), 0 0 0 1px rgba(255,255,255,0.3), inset 0 1px 0 rgba(255,255,255,0.8)',
  border: '1px solid rgba(255,255,255,0.4)',
}));

const MessagesBody = styled(Box)(({ theme }) => ({
  flex: 1,
  overflowY: "auto",
  padding: "1.5rem",
  ...commonStyles.customScrollbar(theme),
}));

const ChatFull = () => {
  const theme = useTheme();
  const location = useLocation();

  const [search, setSearch] = useState('');
  const [activeRoomId, setActiveRoomId] = useState(null);
  const [room, setRoom] = useState([]);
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

  return (
    <ChatAppContainer style={{
      flexDirection: isMobile ? 'column' : 'row',
      width: isMobile ? '100%' : '80vw',
      height: isMobile ? '100vh' : '80vh'
    }}>
      <Box
        sx={{
          position: 'fixed',
          top: 16,
          right: 16,
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '10px 18px',
          borderRadius: '20px',
          background: wsConnected 
            ? 'linear-gradient(135deg, #10b981, #34d399)' 
            : 'linear-gradient(135deg, #ef4444, #f87171)',
          color: 'white',
          fontSize: '13px',
          fontWeight: 600,
          zIndex: 9999,
          boxShadow: wsConnected
            ? '0 6px 20px rgba(16, 185, 129, 0.5)'
            : '0 6px 20px rgba(239, 68, 68, 0.5)',
          transition: 'all 0.3s ease',
          cursor: 'pointer',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: wsConnected
              ? '0 8px 25px rgba(16, 185, 129, 0.6)'
              : '0 8px 25px rgba(239, 68, 68, 0.6)',
          }
        }}
      >
        <Box
          sx={{
            ...commonStyles.statusIndicator(wsConnected ? '#fff' : '#fff'),
            animation: wsConnected ? 'pulse 2s ease-in-out infinite' : 'blink 1s ease-in-out infinite',
          }}
        />
        <Typography sx={{ fontWeight: 600, fontSize: '13px' }}>
          {wsConnected ? 'Connected' : 'Disconnected'}
        </Typography>
      </Box>

      {!isMobile && (
        <>
        <ChatModal
          id={localStorage.getItem('key')}
          modal={modal}
          setModal={setModal}
        />
          <ChatContainer>
            <h3>💬 Direct Message</h3>
            <SearchInput
              type="text"
              placeholder="🔍 Search conversations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <ul>
               {filteredRooms.map(({ profiles, avatar }, index) => {
                 if (!profiles || !profiles.id) return null;
                 
                 return (
                   <React.Fragment key={profiles.id}>
                     <ChatItem active={activeRoomId === profiles.id} onClick={() => handleSelectRoom(profiles.id)}>
                       <Box sx={{ ...commonStyles.pulseAnimation(theme) }}>
                         <img alt='room-img' src={avatar || 'https://via.placeholder.com/50'} />
                       </Box>
                       <div>
                          <Typography 
                            component="span"
                            sx={{ 
                              fontWeight: 600,
                              fontSize: '0.95rem',
                              color: theme.palette.text.primary,
                              ...(activeRoomId === profiles.id ? { 
                                ...commonStyles.gradientText(theme),
                                filter: 'brightness(1.3)'
                              } : {})
                            }}
                          >
                            {profiles?.is_group 
                              ? (profiles?.name === "Public" ? "🌐 Public Channel" : (profiles?.name || "👥 Group Chat")) 
                              : profiles?.email || "Unknown"}
                          </Typography>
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
              <MessagesPaper>
                <MessagesBody>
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
                </MessagesBody>
                <ChatInput
                  ws={ws}
                  setId={newMsg => {
                    if (!newMsg || !newMsg.message) return;
                    setSortedChat(prev => [...prev, newMsg])
                  }}
                  friend={friendEmail}
                  activeRoomId={activeRoomId}
                />
              </MessagesPaper>
            </Chat>
          </CenterContainer>
        </>
      )}

      {isMobile && mobileView === 'list' && (
        <ChatContainer>
          <h3>💬 Direct Message</h3>
          <SearchInput
            type="text"
            placeholder="🔍 Search conversations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <ul>
            {filteredRooms.map(({ profiles, avatar }, index) => {
              if (!profiles || !profiles.id) return null;
              
              return (
                <React.Fragment key={profiles.id}>
                  <ChatItem active={activeRoomId === profiles.id} onClick={() => handleSelectRoom(profiles.id)}>
                    <Box sx={{ ...commonStyles.pulseAnimation(theme) }}>
                      <img alt='room-img' src={avatar || 'https://via.placeholder.com/50'} />
                    </Box>
                    <div>
                      <Typography 
                        component="span"
                        sx={{ 
                          fontWeight: 600,
                          fontSize: '0.95rem',
                          color: theme.palette.text.primary,
                          ...(activeRoomId === profiles.id ? { 
                            ...commonStyles.gradientText(theme),
                            filter: 'brightness(1.3)'
                          } : {})
                        }}
                      >
                      {profiles?.is_group 
                        ? (profiles?.name === "Public" ? "🌐 Public Channel" : (profiles?.name || "👥 Group Chat")) 
                        : profiles?.email || "Unknown"}
                      </Typography>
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
            <button 
              style={{ 
                marginBottom: '0.5rem',
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${adjustColor(theme.palette.primary.main, 15)})`,
                color: 'white',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: `0 4px 12px ${theme.palette.primary.main}40`
              }} 
              onClick={() => setMobileView('list')}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = `0 6px 20px ${theme.palette.primary.main}50`;
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = `0 4px 12px ${theme.palette.primary.main}40`;
              }}
            >
              ← Back
            </button>
            <MessagesPaper>
              <MessagesBody>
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
              </MessagesBody>
              <ChatInput
                ws={ws}
                setId={newMsg => {
                  if (!newMsg || !newMsg.message) return;
                  setSortedChat(prev => [...prev, newMsg])
                }}
                friend={friendEmail}
                activeRoomId={activeRoomId}
              />
            </MessagesPaper>
          </Chat>
        </CenterContainer>
      )}
    </ChatAppContainer>
  );
};

export default ChatFull;