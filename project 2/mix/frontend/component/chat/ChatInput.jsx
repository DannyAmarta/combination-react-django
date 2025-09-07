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
    // margin: theme.spacing(1), // you can add theme if needed
  }
}));

export const ChatInput = ({setId, friend}) => {
  const classes = useStyles();
  const [input, setInput] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    console.log('to be submitted', input)
    const email = localStorage.getItem('email')

    AxiosInstance.get(`channel/${email}`).then((res)=>{
      console.log('channel fetch email', res.data)
      const data = {
        email: email,
        message: input,
        channel: res.data.id,
        timestamp: dayjs().format('YYYY-MM-DD HH:mm')
      }
      AxiosInstance.post('message/', {
        email: email,
        message: input,
        channel: res.data.id,
        to: friend
      }).then((res)=>{
        console.log('message sent', res.data)
        setId(data)
      })
    })
    setInput('')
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
