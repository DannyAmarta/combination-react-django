import TextField from "@mui/material/TextField";
import { styled } from "@mui/material/styles";  
import { makeStyles } from "@mui/styles";
import SendIcon from "@mui/icons-material/Send";
import Button from "@mui/material/Button";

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

export const ChatInput = () => {
  const classes = useStyles();
  return (
    <>
      <form className={classes.wrapForm} noValidate autoComplete="off">
        <TextField
          id="standard-text"
          label="メッセージを入力"
          className={classes.wrapText}
        />
        <Button variant="contained" color="primary" className={classes.button}>
          <SendIcon />
        </Button>
      </form>
    </>
  );
};
