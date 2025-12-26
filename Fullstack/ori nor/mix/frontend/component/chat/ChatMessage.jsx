import React from "react";
import { makeStyles } from "@mui/styles"; 
import Avatar from "@mui/material/Avatar";


const useStyles = makeStyles(() => ({
  messageRow: {
    // display: "flex"
    display: "flex",
    alignItems: "flex-start",
    marginBottom: "1rem"
  },
  messageRowRight: {
    display: "flex",
    justifyContent: "flex-end",
    marginBottom: "1rem"
  },
   messageBlue: {
    position: "relative",
    padding: "12px 16px",
    background: "linear-gradient(135deg,#6EC6FF,#2196F3)",
    // background: 'linear-gradient(135deg,#8fd3f4,#84fab0)', // gentle gradient
    color: "#fff",
    maxWidth: "70%",
    fontFamily: "'Open Sans',sans-serif",
    fontSize: "0.9rem",
    borderRadius: '24px 24px 24px 8px',
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },
  messageOrange: {
    position: "relative",
    padding: "12px 16px",
    background: "linear-gradient(135deg,#f6d365,#fda085)",
    //  background: 'linear-gradient(135deg,#fbc2eb,#a6c1ee)', // gentle gradient for self bagus ini
    color: "#000",
    maxWidth: "70%",
    fontFamily: "'Open Sans',sans-serif",
    fontSize: "0.9rem",
    borderRadius: '24px 24px 24px 8px',
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },
  messageTimeStampRight: {
    display: "block",
    fontSize: "0.75rem",
    opacity: 0.7,
    marginTop: "4px",
    minWidth:'150px'
  },
  displayName: {
    fontSize: "0.8rem",
    marginLeft: "0.5rem",
    marginBottom: "0.3rem",
    color: "#444"
  },
  avatar: {
    width: 40,
    height: 40,
    boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
  }
}));

export const MessageLeft = (props) => {
  const message = props.message ? props.message : "no message";
  const timestamp = props.timestamp ? props.timestamp : "";
  const photoURL = props.photoURL ? props.photoURL : "dummy.js";
  const displayName = props.displayName ? props.displayName : "名無しさん";
  const classes = useStyles();

    return (
    <>
      <div className={classes.messageRow}>
        <Avatar
          alt={displayName}
          className={classes.orange}
          src={photoURL}
          ></Avatar>
        <div>
          <div className={classes.displayName}>{displayName}</div>
          <div className={classes.messageBlue}>
            <div>
              <p className={classes.messageContent}>{message}</p>
            </div>
            <div className={classes.messageTimeStampRight}>{timestamp.slice(0, 16)}</div>
          </div>
        </div>
      </div>
    </>
  );
};

// avatarが右にあるメッセージ（自分）
export const MessageRight = (props) => {
  const classes = useStyles();
  const message = props.message ? props.message : "no message";
  const timestamp = props.timestamp ? props.timestamp : "";
  const key = props.myid? props.myid: 0
  const setModal = props.setModal ? props.setModal : () => {};
  const handleChange = (event) => {
    event.preventDefault()
    console.log('key', key)
    localStorage.setItem('key', key)
    setModal(true)
  }
  return (
    <div className={classes.messageRowRight} onClick={handleChange}>
      <div className={classes.messageOrange}>
        <p className={classes.messageContent}>{message}</p>
        <div className={classes.messageTimeStampRight}>{timestamp.slice(0, 16)}</div>
      </div>
    </div>
  );
};
