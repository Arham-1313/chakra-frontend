import * as React from 'react'
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Snackbar
} from '@material-ui/core'
import {
  StyledButton,
  StyledButtonGroup
} from '../../../../styles/button.module.css'
import { deletePage } from '../../../../redux/actions/Manage'
import Router from 'next/router'
import { useDispatch } from 'react-redux'
import MuiAlert from '@material-ui/lab/Alert'

export default function DeletePageModal(props) {
  const dispatch = useDispatch()
  const [disabled, setDisabled] = React.useState(false)

  const DELETE_SUCCESS = 200

  const [deleteLoading, setDeleteLoading] = React.useState(false)
  const [deleteState, setDeleteState] = React.useState(DELETE_SUCCESS)
  const [showToast, setShowToast] = React.useState(false)

  const vertical = 'center'
  const horizontal = 'center'

  function Alert(props) {
    console.log(deleteState)
    switch (deleteState) {
      case DELETE_SUCCESS:
        return (
          <MuiAlert
            onClose={handleClose}
            severity='success'
            elevation={6}
            variant='filled'
          >
            Deleted Page successfully
          </MuiAlert>
        )
      default:
        return (
          <MuiAlert
            onClose={handleClose}
            severity='error'
            elevation={6}
            variant='filled'
          >
            Delete Page failed
          </MuiAlert>
        )
    }
  }

  const handleClose = () => {
    setShowToast(false)
  }

  React.useEffect(() => {}, [disabled])
  const handleDelete = () => {
    dispatch(
      deletePage(props.pageId, (status) => {
        setDeleteState(status)
        setDeleteLoading(false)
        setShowToast(true)
        if (status === 200) {
          Router.push('/home/')
        } else {
          console.log('Error deleting page!')
        }
      })
    )
  }

  return (
    <Dialog open={props.open}>
      <DialogTitle>Are you sure you want to delete this page?</DialogTitle>
      <DialogContent>
        This is a permanent action. Page once deleted can not be recovered.
      </DialogContent>
      <DialogActions>
        <StyledButtonGroup>
          <StyledButton
            variant='outlined'
            disabled={deleteLoading}
            onClick={() => {
              handleDelete()
            }}
          >
            YES
          </StyledButton>
          <Snackbar
            anchorOrigin={{ vertical, horizontal }}
            open={showToast}
            autoHideDuration={3000}
            onClose={handleClose}
          >
            <Alert onClose={handleClose} />
          </Snackbar>
          <StyledButton variant='contained' onClick={props.onClose}>
            NO
          </StyledButton>
        </StyledButtonGroup>
      </DialogActions>
    </Dialog>
  )
}
