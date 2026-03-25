import TextField from "@mui/material/TextField";
import { styled } from "@mui/material/styles";  
import { makeStyles } from "@mui/styles";
import SendIcon from "@mui/icons-material/Send";
import Button from "@mui/material/Button";
import { useState } from "react";
import AxiosInstance from "../AxiosInstance";
import { useNavigate } from "react-router";
import dayjs from "dayjs";

const useStyles = makeStyles(() => ({
  wrapForm: {
    display: "flex",
    justifyContent: "center",
    width: "95%",
    margin: "0 auto"
  },
  wrapText: {
    width: "100%"
  },
  button: {
    // margin: theme.spacing(1), 
  }
}));

export const ChatInput = ({ws, setId, friend, activeRoomId}) => {
  const classes = useStyles();
  const [input, setInput] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    console.log('to be submitted', input)

    if (!input.trim()) return;

    const email = localStorage.getItem('email')

    // Send via WebSocket if connected (ws is a ref, so access ws.current)
    if (ws && ws.current && ws.current.readyState === WebSocket.OPEN) {
      const wsPayload = {
        message: input, 
        email: email,
        to: friend,
      };
      
      ws.current.send(JSON.stringify(wsPayload));
      
      console.log('Message sent via WebSocket:', wsPayload);
      setInput('');
    } else {
     
      console.log('WebSocket not connected, using HTTP fallback');

      const httpPayload = {
        to_email: friend,    
        message: input       

      };

      try {
       
        const res = await AxiosInstance.post('message/', httpPayload) ;
        
        console.log('Message sent via HTTP:', res.data);
        
        // Update local state with server response
        const newMessage = {
          id: res.data.message_id,
          email: email,
          message: input,
          to: friend,
          timestamp: res.data.timestamp,
          channel: res.data.channel
        };

        setId(newMessage);
        setInput('');
      } catch (error) {
        console.error('Error sending message via HTTP:', error);
        console.error('Error details:', error.response?.data);
        alert('Failed to send message. Please try again.');
      }
    }
  }
  
  return (
    <>
      <form className={classes.wrapForm} onSubmit={handleSubmit}>
        <TextField
          id="standard-text"
          label="Type a message"
          className={classes.wrapText}
          value={input}
          onChange={(e)=>{setInput(e.target.value)}}
        />
        <Button variant="contained" color="primary" className={classes.button} type="submit">
          <SendIcon />
        </Button>
      </form>
    </>
  );
};