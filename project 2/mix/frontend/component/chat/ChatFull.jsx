import React, { useState, useEffect, useRef } from 'react';
import { styled, useTheme } from '@mui/material/styles';
import AxiosInstance from '../AxiosInstance';
import { makeStyles } from "@mui/styles";
import { MessageLeft, MessageRight } from "./ChatMessage.jsx";
import { ChatInput } from "./ChatInput.jsx";
import useMediaQuery from '@mui/material/useMediaQuery';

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
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [search, setSearch] = useState('');
  const [activeRoomId, setActiveRoomId] = useState(null);
  const [room, setRoom] = useState([{ id: 0, email: 'example@example.com', photourl: '' }]);
  const [redChat, setRedChat] = useState([]);
  const [blueChat, setBlueChat] = useState([]);
  const [sortedChat, setSortedChat] = useState([]);
  const [friendEmail, setFriendEmail] = useState('');
  const [firstChannel, setFirstChannel] = useState(0);
  const email = localStorage.getItem('email');

  const filteredRooms = room.filter(room =>
    room.email?.toLowerCase().includes(search.toLowerCase())
  );

  const [mobileView, setMobileView] = useState('list');

  const handleSelectRoom = (id) => {
    setActiveRoomId(id);
    if (isMobile) setMobileView('chat');
  };

  useEffect(() => {
    AxiosInstance.get('channel/').then((res) => {
      setRoom(res.data);
      setFirstChannel(res.data[0].id);
    });
  }, []);

  useEffect(() => {
    AxiosInstance.get(`message/${email}`).then((res) => {
      setRedChat(res.data);
      AxiosInstance.get(`channel/${activeRoomId}`).then((res) => {
        setFriendEmail(res.data.email);
        if (activeRoomId === firstChannel) {
          AxiosInstance.get(`message/1/`).then((res) => {
            setBlueChat(res.data);
          });
        } else {
          AxiosInstance.get(`message/${res.data.email}`).then((res) => {
            setBlueChat(res.data);
          });
        }
      });
    });
  }, [activeRoomId]);

  useEffect(() => {
    if (redChat.length === 0 && blueChat.length === 0) return setSortedChat([]);
    const filterredRed = redChat.filter(res => res.to === friendEmail);
    const filterredBlue =
      activeRoomId === firstChannel ?
        blueChat.filter(res => res.to === friendEmail)
        :
        blueChat.filter(res => res.to === localStorage.getItem('email'));

    const merged = [...filterredRed, ...filterredBlue].sort((a, b) => {
      const dateA = new Date(a.timestamp.replace(" ", "T"));
      const dateB = new Date(b.timestamp.replace(" ", "T"));
      return dateA - dateB;
    });

    setSortedChat(merged);
  }, [redChat, blueChat]);

  const messagesEndRef = useRef(null);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [sortedChat]);

  const classes = useStyles();

  return (
    <ChatAppContainer style={{
      flexDirection: isMobile ? 'column' : 'row',
      width: isMobile ? '100%' : '80vw',
      height: isMobile ? '100vh' : '80vh'
    }}>
      {/* Desktop */}
      {!isMobile && (
        <>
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
              {filteredRooms.map(({ id, email, photourl }) => (
                id === firstChannel ?
                  <ChatItem key={id} active={activeRoomId === id} onClick={() => handleSelectRoom(id)}>
                    <img alt='room-img' src={photourl} />
                    <div><span>Public Channel</span></div>
                  </ChatItem>
                  :
                  email !== localStorage.getItem('email') ?
                    <ChatItem key={id} active={activeRoomId === id} onClick={() => handleSelectRoom(id)}>
                      <img alt='room-img' src={photourl} />
                      <div><span>{email}</span></div>
                    </ChatItem>
                    : null
              ))}
            </ul>
          </ChatContainer>

          <CenterContainer>
            <Chat>
              <div className={classes.paper} elevation={2}>
                <div className={classes.messagesBody}>
                  {activeRoomId ?
                    sortedChat.map((msg, i) =>
                      msg.email === localStorage.getItem('email') ? (
                        <MessageRight
                          key={i}
                          message={msg.message}
                          timestamp={msg.timestamp}
                          photoURL={msg.channels?.photourl}
                          displayName={msg.email}
                        />
                      ) : (
                        <MessageLeft
                          key={i}
                          message={msg.message}
                          timestamp={msg.timestamp}
                          photoURL={msg.channels?.photourl}
                          displayName={msg.email}
                        />
                      )
                    ) : null}
                  <div ref={messagesEndRef} />
                </div>
                <ChatInput
                  setId={newMsg => setSortedChat(prev => [...prev, newMsg])}
                  friend={friendEmail}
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
            {filteredRooms.map(({ id, email, photourl }) => (
              id === firstChannel ?
                <ChatItem key={id} active={activeRoomId === id} onClick={() => handleSelectRoom(id)}>
                  <img alt='room-img' src={photourl} />
                  <div><span>Public Channel</span></div>
                </ChatItem>
                :
                email !== localStorage.getItem('email') ?
                  <ChatItem key={id} active={activeRoomId === id} onClick={() => handleSelectRoom(id)}>
                    <img alt='room-img' src={photourl} />
                    <div><span>{email}</span></div>
                  </ChatItem>
                  : null
            ))}
          </ul>
        </ChatContainer>
      )}

      {/* Mobile chat */}
      {isMobile && mobileView === 'chat' && (
        <CenterContainer>
          <Chat>
            <button style={{ marginBottom: '0.5rem' }} onClick={() => setMobileView('list')}>
              ← Back
            </button>
            <div className={classes.paper} elevation={2}>
              <div className={classes.messagesBody}>
                {activeRoomId ?
                  sortedChat.map((msg, i) =>
                    msg.email === localStorage.getItem('email') ? (
                      <MessageRight
                        key={i}
                        message={msg.message}
                        timestamp={msg.timestamp}
                        photoURL={msg.channels?.photourl}
                        displayName={msg.email}
                      />
                    ) : (
                      <MessageLeft
                        key={i}
                        message={msg.message}
                        timestamp={msg.timestamp}
                        photoURL={msg.channels?.photourl}
                        displayName={msg.email}
                      />
                    )
                  ) : null}
                <div ref={messagesEndRef} />
              </div>
              <ChatInput
                setId={newMsg => setSortedChat(prev => [...prev, newMsg])}
                friend={friendEmail}
              />
            </div>
          </Chat>
        </CenterContainer>
      )}
    </ChatAppContainer>
  );
};

export default ChatFull;


// import React from 'react';
// import { styled } from '@mui/material/styles';
// import { useState } from 'react';
// import AxiosInstance from '../AxiosInstance';
// import { useEffect } from 'react';
// import { makeStyles } from "@mui/styles"; 
// import { MessageLeft, MessageRight } from "./ChatMessage.jsx";
// import { ChatInput } from "./ChatInput.jsx";
// import { useRef } from 'react';
// import Grid from '@mui/material/Grid';

// const ChatAppContainer = styled('div')(({ theme }) => ({
//   '--vertical-padding': '3vh',
//   borderRadius: 24,
//   display: 'flex',
//   height: '80vh',
//   width: '80vw',
//   justifyContent: 'space-between',
//   background: '#e5e7e8',
//   boxShadow:
//     'rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px',
//   [theme.breakpoints.down('md')]: {
//     position: 'relative',
//     width: '100%',
//     height: '100vh',
//     flexDirection: 'column-reverse',
//     fontSize: '0.85rem',
//     gap: 0,
//   },
// }));

// const CenterContainer = styled('div')(({ theme }) => ({
//   display: 'flex',
//   flex: 1,
//   gap: '1.5vw',
//   flexDirection: 'column',
//   height: '100%',
//   margin: 'auto 0',
//   padding: '3vw 1vw',
//   [theme.breakpoints.down('md')]: {
//     height: '80%',
//   },
// }));

// const Chat = styled('div')(({ theme }) => ({
//   padding: 'var(--vertical-padding) var(--vertical-padding) 1.5vh var(--vertical-padding)',
//   display: 'flex',
//   flex: 1,
//   flexDirection: 'column',
//   height: '80%',
//   background: '#fff',
//   borderRadius: 30,
//   [theme.breakpoints.down('md')]: {
//     margin: '0 2.5vw',
//   },
// }));

// const ChatContainer = styled('div')(({ theme }) => ({
//   '--space': '1em',
//   '--horizontal-space': '2vw',
//   display: 'flex',
//   flexDirection: 'column',
//   width: '26%',
//   height: '100%',
//   paddingTop: 'var(--vertical-padding)',
//   overflow: 'auto',
//   borderTopLeftRadius: 24,
//   borderBottomLeftRadius: 24,
//   zIndex: theme.zIndex.drawer,
//   background: theme.palette.primary.main,
//   color: theme.palette.text.primary,
//   scrollbarWidth: 'none',
//   msOverflowStyle: 'none',
//   '&::-webkit-scrollbar': { display: 'none' },
//   '& h3': {
//     fontSize: '1.2em',
//     fontWeight: 500,
//     padding: '0.9em var(--horizontal-space)',
//   },
//   '& ul': {
//     padding: 0,
//     margin: 0,
//   },
// }));

// const ChatItem = styled('li', {
//   shouldForwardProp: (prop) => prop !== 'active',
// })(({ theme, active }) => ({
//   display: 'flex',
//   gap: '1vw',
//   width: '100%',
//   flex: 1,
//   padding: 'var(--space) var(--horizontal-space)',
//   listStyle: 'none',
//   background: active ? theme.palette.primary.main : 'transparent',
//   cursor: 'pointer',
//   transition: 'all .05s',
//   '&:hover': {
//     background: active ? theme.palette.primary.dark : 'var(--blue-active-color)',
//   },
//   '& img': {
//     height: '3vw',
//     width: '3vw',
//     borderRadius: '20px',
//     objectFit: 'cover',
//   },
//   '& div': {
//     display: 'flex',
//     flexDirection: 'column',
//     justifyContent: 'center',
//   },
//   '& span': {
//     fontWeight: 500,
//     fontSize: '0.8em',
//   },
// }));

// const useStyles = makeStyles(() => ({
//   paper: {
//     width: "100%",
//     height: "100%",
//     display: "flex",
//     flexDirection: "column",
//     borderRadius: '24px 24px 24px 8px',
//     overflow: 'hidden',
//     backgroundColor: 'rgba(255,255,255,0.85)',
//     backdropFilter: 'blur(8px)',
//     boxShadow: '0 15px 40px rgba(0,0,0,0.1)',
//   },
//   messagesBody: {
//     flex: 1,
//     overflowY: "auto",
//     padding: "1.2rem",
//     "&::-webkit-scrollbar": {
//       width: "6px"
//     },
//     "&::-webkit-scrollbar-thumb": {
//       backgroundColor: "rgba(0,0,0,0.2)",
//       borderRadius: "3px"
//     }
//   }
// }));

// const ChatFull = () => {
//     const [search, setSearch] = useState('');
//     const [activeRoomId, setActiveRoomId] = useState(null);
//     const [room, setRoom] = useState([{
//       id: 0,
//       email: 'example@example.com',
//       photourl: '',
//     }])
//     const [redChat, setRedChat] = useState([]) 
//     const [blueChat, setBlueChat] = useState([]) 
//     const [sortedChat, setSortedChat] = useState([])
//     const [friendEmail, setFriendEmail] = useState('')
//     const filteredRooms = room.filter(room =>
//         room.email?.toLowerCase().includes(search.toLowerCase()) 
//         // || room.description.toLowerCase().includes(search.toLowerCase())
//       );
//     const [firstChannel, setFirstChannel] = useState(0)
//     const email = localStorage.getItem('email')

//     useEffect(()=>{
//       AxiosInstance.get('channel/').then((res)=>{
//         console.log('channel room', res.data)
//         setRoom(res.data)
//         setFirstChannel(res.data[0].id)
//       })
      
//     },[])
//     useEffect(()=>{
//       console.log('activeroom', activeRoomId)
//       AxiosInstance.get(`message/${email}`).then((res)=>{
//         setRedChat(res.data)
//         console.log('message for render useremail', res.data)
//         AxiosInstance.get(`channel/${activeRoomId}`).then((res)=>{
//           setFriendEmail(res.data.email)
//           console.log('getting friend email', res.data)
//           if(activeRoomId === firstChannel){
//             AxiosInstance.get(`message/1/`).then((res)=>{
//               setBlueChat(res.data)    
//             })
//           }
//           else{
//             AxiosInstance.get(`message/${res.data.email}`).then((res)=>{
//               setBlueChat(res.data)   
//             })
//           }
//           console.log('current blue chat', res.data)
//           console.log('current red chat', redChat)
//         })
//       })
      
//     },[activeRoomId])
    

  
//   useEffect(() => {
//     if (redChat.length === 0 && blueChat.length === 0) return setSortedChat([]);
//     const filterredRed = redChat.filter(res=>res.to === friendEmail)
//     const filterredBlue = 
//     activeRoomId === firstChannel?
//     blueChat.filter(res=>res.to === friendEmail)
//     :
//     blueChat.filter(res=>res.to === localStorage.getItem('email'))
    
//     console.log('filter blue', filterredBlue)

//     const merged = [...filterredRed, ...filterredBlue].sort((a, b) => {
//       const dateA = new Date(a.timestamp.replace(" ", "T"));
//       const dateB = new Date(b.timestamp.replace(" ", "T"));
//       return dateA - dateB; // ascending
//     });

//     setSortedChat(merged);
//   }, [redChat, blueChat]);
  
//   const messagesEndRef = useRef(null);
//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   };
//   useEffect(() => {
//     scrollToBottom();
//   }, [sortedChat]);
  
//   const classes = useStyles();
//   return (
//       <ChatAppContainer>
//           <ChatContainer>
            
//           <h3>Direct Message</h3>

//           <input
//               type="text"
//               placeholder="Search.."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               style={{
//               margin: '0.5em var(--horizontal-space)',
//               padding: '0.5em',
//               borderRadius: '8px',
//               border: 'none',
//               width: 'calc(100% - 2*var(--horizontal-space))'
//               }}
//           />

//           <ul>
//               {filteredRooms.map(({ id, email, photourl }) => (
//                 id === firstChannel?
//                 <ChatItem
//                     key={id}
//                     active={activeRoomId === id}
//                     onClick={() => setActiveRoomId(id)}
//                 >
//                   <img alt='room-img' src={photourl} />
//                   <div>
//                     <span>Public Channel</span>
//                   </div>
                  
//                 </ChatItem>
//                 :
//                 email !== localStorage.getItem('email')?
//                 <ChatItem
//                     key={id}
//                     active={activeRoomId === id}
//                     onClick={() => setActiveRoomId(id)}
//                 >
                  
//                   <img alt='room-img' src={photourl} />
//                   <div>
//                     <span>{email}</span>
//                   </div>
                  
//                 </ChatItem>
//                 :
//                 null
//               ))}
//           </ul>
//           </ChatContainer>
//           <CenterContainer>
//               <Chat>
//               <div className={classes.paper} elevation={2}>
//                   <div className={classes.messagesBody}>
//                     {activeRoomId?
//                     sortedChat.map((msg, i) =>
//                       msg.email === localStorage.getItem('email') ? (
//                         <MessageRight
//                           key={i}
//                           message={msg.message}
//                           timestamp={msg.timestamp}
//                           photoURL={msg.channels?.photourl}
//                           displayName={msg.email}
//                         />
//                       ) : (
//                         <MessageLeft
//                           key={i}
//                           message={msg.message}
//                           timestamp={msg.timestamp}
//                           photoURL={msg.channels?.photourl}
//                           displayName={msg.email}
//                         />
//                       )
//                     )
//                     :
//                     null
//                     }

//                     <div ref={messagesEndRef} />
                      
//                   </div>
                  
//                   <ChatInput 
//                   setId={newMsg => setSortedChat(prev => [...prev, newMsg])}
//                   friend={friendEmail}
//                   />
//               </div>
//               </Chat>
//           </CenterContainer>

//       </ChatAppContainer>
//   );
// };

// export default ChatFull;