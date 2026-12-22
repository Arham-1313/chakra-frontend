import {
  Dialog,
  DialogTitle,
  DialogActions,
  DialogContent,
  Typography,
} from '@material-ui/core'
import { useId, useState } from 'react'
import { TextField } from '@material-ui/core'
import {
  StyledButton,
  StyledButtonGroup,
} from '../../../../styles/button.module.css'
import { useStyles } from './index.css'
import { renderAs, StyledTypographyDark } from '../../../../styles/typography.module.css'
export const RejectModal = props => {
  const titleId = useId()
  const classes = useStyles()
  const [rejectionReason, setRejectionReason] = useState('')
  const handleChange = e => {
    setRejectionReason(e.target.value)
  }
  const handleClose = () => {
    setRejectionReason('')
    props.onClose()
  }
  const handleReject = () => {
    props.onReject(props.objectID, rejectionReason)
    handleClose()
  }
  return (
    <Dialog open={props.open} onClose={handleClose} aria-labelledby={titleId}>
      <DialogContent className={classes.dialog}>
        <StyledTypographyDark id={titleId} {...renderAs('h2')}>
          Rejection Reason:
        </StyledTypographyDark>
        <TextField
          fullWidth
          id='standard-multiline-flexible'
          label='Reason'
          multiline
          value={rejectionReason}
          onChange={handleChange}
          variant='standard'
        />
      </DialogContent>
      <DialogActions>
        <StyledButton onClick={handleClose} variant='outlined'>
          Cancel
        </StyledButton>
        <StyledButton onClick={handleReject} variant='contained'>
          Reject
        </StyledButton>
      </DialogActions>
    </Dialog>
  )
}
