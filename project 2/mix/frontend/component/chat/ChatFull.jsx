import React, { useState, useEffect, useRef } from 'react';
import { styled, useTheme } from '@mui/material/styles';
import AxiosInstance from '../AxiosInstance';
import { makeStyles } from "@mui/styles";
import { MessageLeft, MessageRight } from "./ChatMessage.jsx";
import { ChatInput } from "./ChatInput.jsx";
import useMediaQuery from '@mui/material/useMediaQuery';
import ChatModal from './ModalMessage.jsx';
import { useLocation } from 'react-router-dom';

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
  // color: theme.palette.text.primary,
  color: 'white',
  scrollbarWidth: 'none',
  msOverflowStyle: 'none',
  '&::-webkit-scrollbar': { display: 'none' },
  '& h3': {
    fontSize: '1.2em',
    fontWeight: 500,
    padding: '0.9em var(--horizontal-space)',
  },
  '& ul': {
    padding: 0,
    margin: 0,
  },
  [theme.breakpoints.down('md')]: {
    width: '100%',        // full width
    height: '100vh',      // full height
    borderRadius: 28,      // square corners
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
  cursor: 'pointer',
  transition: 'all .05s',
  '&:hover': {
    background: active ? theme.palette.primary.dark : 'var(--blue-active-color)',
  },
  '& img': {
    height: '3vw',
    width: '3vw',
    borderRadius: '20px',
    objectFit: 'cover',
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
        skill: [
            1
        ],
        skill_name: [
            "ActionScript"
        ],
        is_creatted: true
    },
    "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    "profile": 1
  }]);
  // const [redChat, setRedChat] = useState([]);
  // const [blueChat, setBlueChat] = useState([]);
  // const [firstChannel, setFirstChannel] = useState(0);
  const [sortedChat, setSortedChat] = useState([]);
  const [friendEmail, setFriendEmail] = useState('');
  const [modal, setModal] = useState(false)
  const [channelData, setChannelData] = useState([])
  
  // WebSocket reference
  const ws = useRef(null);
  const [wsConnected, setWsConnected] = useState(false);

  const currentUserEmail = localStorage.getItem('email');
  const filteredRooms = room.filter(r => {
    if (!r || !r.profiles) return false;
    const email = r.profiles.email || '';
    // ✅ Don't show your own profile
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
  // Load rooms on mount
  useEffect(() => {
    AxiosInstance.get(`avatar/`)
      .then((res)=>{
        console.log('avatar for chat(setroom)', res.data)
        // Validate the data before setting
        const validRooms = (res.data || []).filter(room => 
          room && room.profiles && room.profiles.id
        );
        setRoom(validRooms);
      })
      .catch((err) => {
        console.error('Error fetching avatars:', err);
        setRoom([]);
      });
    
    // setFirstChannel(null);
  }, []);

  // useEffect(()=>{
  //   console.log("fRooms data:", filteredRooms);
  // },[filteredRooms])
  
  // useEffect(()=>{
  //   console.log("Rooms data:", room);
  // },[room])


  // 👇 Auto-load channel if navigated from another page
  useEffect(() => {
    const channelIdFromNav = location.state?.channel_id;
    if (!channelIdFromNav) return;

    console.log('📡 Auto-connecting to channel from navigate:', channelIdFromNav);

    const loadChannelById = async () => {
      try {
        const channelRes = await AxiosInstance.get(`channel/${channelIdFromNav}/`);
        console.log('✅ Loaded channel via navigate:', channelRes.data);
        setChannelData(channelRes.data);

        // ✅ Mark this as active chat so rendering and input work
        setActiveRoomId(channelRes.data.participants?.find(
          p => p.email !== localStorage.getItem('email')
        )?.id || channelIdFromNav);

        // ✅ Optionally set friend email
        const other = channelRes.data.participants?.find(
          p => p.email !== localStorage.getItem('email')
        );
        if (other) setFriendEmail(other.email);

        // ✅ Load messages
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



  // WebSocket connection for active room
  useEffect(() => {

    // if (!activeRoomId) return;
    if (!channelData || !channelData.id) return;

    // Close existing WebSocket
    if (ws.current) {
      ws.current.close();
    }

    // Create WebSocket connection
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
        // More robust validation
        if (!data || typeof data !== 'object' || !data.message || !data.id) {
          console.warn('Invalid message structure:', data);
          return;
        }
        console.log('WebSocket message received:', data);
        
        // Add new message to sortedChat
        const newMessage = {
          id: data.id,
          email: data.email || "",       // fallback if no sender id
          message: data.message || "",
          to: data.to || "",
          timestamp: data.timestamp || new Date().toISOString(),
          channel: channelId,
          channels: {
            photourl: channelData.photourl,
            participants: channelData.participants || [] // ✅ ensure always array
          }
        };
      
        console.log('newMessage setsortedchat', newMessage)
        setSortedChat(prev => {
          // Check if message already exists (to avoid duplicates)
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

    // Cleanup on unmount or when room changes
    return () => {
      if (ws.current) {
        ws.current.close();
      }
    };
  }, [channelData]);

  // Load messages when active room changes
  // useEffect(() => {
  //   if (!activeRoomId) return;

  //   const selectedRoom = room.find(r => r.profiles?.id === activeRoomId);
  //   if (!selectedRoom) return;
    
  //   console.log('selected room', selectedRoom)
  //   console.log('to be submitted.. post ch')
  //   console.log('name', selectedRoom.profiles.email)
  //   console.log('participants', activeRoomId)
  //   AxiosInstance.post('channel/', {
  //     name: selectedRoom.profiles.email,
  //     is_group: false,
  //     participant_ids: [activeRoomId],
  //     photourl: //selectedRoom.avatar ||  
  //     "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",  
  //   }).then((channelRes) => {
  //       console.log('✅ Channel created/retrieved:', channelRes.data);
  //       const channelId = channelRes.data.id;
        
  //       // Set channel data and friend email
  //       setChannelData(channelRes.data);
  //       setFriendEmail(selectedRoom.profiles.email);
        
  //       // 2. ✅ Fetch all messages for this channel
  //       return AxiosInstance.get(`message/`, {
  //         params: { channel: channelId }  // Filter by channel ID
  //       });
  //     })
  //     .then((messagesRes) => {
  //       console.log('✅ Loaded messages:', messagesRes.data);
        
  //       // 3. Transform backend messages to frontend format
  //       const loadedMessages = messagesRes.data.map(msg => {
  //         // find sender participant by id
  //         const senderParticipant = channelRes.data.participants?.find(p => p.id === msg.sender);
  //         return {
  //           id: msg.id,
  //           sender: msg.sender,
  //           email: senderParticipant?.email || "Unknown",
  //           message: msg.message,
  //           to: msg.to,
  //           timestamp: msg.timestamp,
  //           channel: msg.channel,
  //           channels: {
  //             photourl: channelRes.data.photourl,
  //             participants: channelRes.data.participants || []
  //           }
  //         };
  //       });
        
  //       // 4. Load into state - replaces old messages
  //       console.log('loadedMessages', loadedMessages)
  //       setSortedChat(loadedMessages);
  //     })
  //     .catch((err) => {
  //       console.error('❌ Error loading channel/messages:', err);
  //       console.error('Error details:', err.response?.data);
        
  //       // Still set friend email even if fetch fails
  //       setFriendEmail(selectedRoom.profiles.email);
  //       setSortedChat([]);  // Clear old messages on error
  //     });
  //   }, [activeRoomId, room]);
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

  // useEffect(() => {
  //   if (redChat.length === 0 && blueChat.length === 0) return setSortedChat([]);
    
  //   // Filter out any invalid messages first
  //   const validRedChat = redChat.filter(msg => msg && msg.message && msg.id);
  //   const validBlueChat = blueChat.filter(msg => msg && msg.message && msg.id);
    
  //   const filterredRed = validRedChat.filter(res => res.to === friendEmail);
  //   const filterredBlue =
  //     activeRoomId === firstChannel ?
  //       validBlueChat.filter(res => res.to === friendEmail)
  //       :
  //       validBlueChat.filter(res => res.to === localStorage.getItem('email'));
    
  //   const merged = [...filterredRed, ...filterredBlue]

  //   const uniqueMessages = Array.from(
  //     new Map(merged.map(msg => [msg.id, msg])).values()
  //   );
    
  //   const sortedUniqueMessages = uniqueMessages.sort((a, b) => {
  //     const dateA = new Date(a.timestamp.replace(" ", "T"));
  //     const dateB = new Date(b.timestamp.replace(" ", "T"));
  //     return dateA - dateB;
  //   });

  //   setSortedChat(sortedUniqueMessages);
  // }, [redChat, blueChat, friendEmail, activeRoomId, firstChannel]);

  const messagesEndRef = useRef(null);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    // Safe logging
    if (sortedChat && Array.isArray(sortedChat)) {
      // console.log('sortedchat', sortedChat.filter(msg => msg && msg.message));
    }
  }, [sortedChat]);
  // sort for coloring text and location left or right
  useEffect(() => {
    // setInterval(()=>{
    //   console.log('sortedchat', sortedChat.filter(msg => msg && msg.message));
    // },[100000])
    // if (redChat.length === 0 && blueChat.length === 0) return setSortedChat([]);
    
    // Filter out any invalid messages first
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
    
    const merged = [...filterredRed, ...filterredBlue]

    const uniqueMessages = Array.from(
      new Map(merged.map(msg => [msg.id, msg])).values()
    );
    
    const sortedUniqueMessages = uniqueMessages.sort((a, b) => {
      const dateA = new Date(a.timestamp.replace(" ", "T"));
      const dateB = new Date(b.timestamp.replace(" ", "T"));
      return dateA - dateB;
    });
    // setInterval(()=>{
    //   console.log('sortedUniqueMessages', sortedUniqueMessages)
    // },[10000])
    setSortedChat(sortedUniqueMessages);
  }, [friendEmail, activeRoomId]);// JANGAN BY SORTEDCHAT NANTI KE TRIGGERRR TERUS JADI NGEFREEZE GK MAU LOAD CHAT 

  const classes = useStyles();

  return (
    <ChatAppContainer style={{
      flexDirection: isMobile ? 'column' : 'row',
      width: isMobile ? '100%' : '80vw',
      height: isMobile ? '100vh' : '80vh'
    }}>
      {/* Connection status indicator */}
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
            <input
              type="text"
              placeholder="Search.."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                margin: '0.5em var(--horizontal-space)',
                padding: '0.5em',
                borderRadius: '8px',
                border: 'none',
                width: 'calc(100% - 2*var(--horizontal-space))'
              }}
            />
            <ul>
               {filteredRooms.map(({ profiles, avatar }) => {
                 // Extra safety check
                 if (!profiles || !profiles.id) return null;
                 
                 return (
                   <ChatItem key={profiles.id} active={activeRoomId === profiles.id} onClick={() => handleSelectRoom(profiles.id)}>
                     <img alt='room-img' src={avatar || 'https://via.placeholder.com/50'} />
                     <div>
                        <span>
                          {profiles?.is_group 
                            ? (profiles?.name === "Public" ? "Public Channel" : (profiles?.name || "Group Chat")) 
                            : profiles?.email || "Unknown"}
                        </span>
                     </div>
                   </ChatItem>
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
                    .filter(msg => msg && msg.message) // Filter out invalid messages
                    .map((msg, i) => {
                      // find the participant who sent this message
                      const senderParticipant = msg.channels?.participants?.find(
                        p => p.email === msg.email//email di parti harus sama dg yang di sortedChat
                      );

                      // my email from localStorage
                      const myEmail = localStorage.getItem("email");

                      // check if this message belongs to me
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

      {/* Mobile list */}
      {isMobile && mobileView === 'list' && (
        <ChatContainer>
          <h3>Direct Message</h3>
          <input
            type="text"
            placeholder="Search.."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              margin: '0.5em var(--horizontal-space)',
              padding: '0.5em',
              borderRadius: '8px',
              border: 'none',
              width: 'calc(100% - 2*var(--horizontal-space))'
            }}
          />
          <ul>
            {filteredRooms.map(({ profiles, avatar }) => {
              // Extra safety check
              if (!profiles || !profiles.id) return null;
              
              return (
                <ChatItem key={profiles.id} active={activeRoomId === profiles.id} onClick={() => handleSelectRoom(profiles.id)}>
                  <img alt='room-img' src={avatar || 'https://via.placeholder.com/50'} />
                  <div>
                    <span>
                    {profiles?.is_group 
                      ? (profiles?.name === "Public" ? "Public Channel" : (profiles?.name || "Group Chat")) 
                      : profiles?.email || "Unknown"}
                    </span>
                  </div>
                </ChatItem>
              );
            })}
          </ul>
        </ChatContainer>
      )} 

      {/* Mobile chat */}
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
                  .filter(msg => msg && msg.message) // Filter out invalid messages
                  .map((msg, i) => {
                      // find the participant who sent this message
                      const senderParticipant = msg.channels?.participants?.find(
                        p => p.email === msg.email//email di parti harus sama dg yang di sortedChat
                      );

                      // my email from localStorage
                      const myEmail = localStorage.getItem("email");

                      // check if this message belongs to me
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