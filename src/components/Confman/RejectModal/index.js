import {
  Dialog,
  DialogTitle,
  DialogActions,
  DialogContent,
} from "@material-ui/core";
import { useState } from "react";
import TextField from "@material-ui/core";
import {
  StyledButton,
  StyledButtonGroup,
} from "../../../../styles/button.module.css";

export const RejectModal = (props) => {
  const [rejectionReason, setRejectionReason] = useState("");
  const handleChange = (e) => {
    setRejectionReason(e.target.value);
  };
  const handleClose = () => {
    setRejectionReason("");
    props.handleclose();
  };
  const handleReject = () => {
    props.onReject(props.objectID);
  };
  return (
    <Dialog open={props.open}>
      <DialogTitle>Rejection Reason:</DialogTitle>
      <DialogContent>
        <TextField
          fullWidth
          id="standard-multiline-flexible"
          label="Multiline"
          multiline
          value={rejectionReason}
          onChange={handleChange}
          variant="standard"
        />
      </DialogContent>
      <DialogActions>
        <StyledButton onClick={handleClose} variant="outlined">
          Cancel
        </StyledButton>
        <StyledButton onClick={handleReject} variant="contained">
          Reject
        </StyledButton>
      </DialogActions>
    </Dialog>
  );
};
