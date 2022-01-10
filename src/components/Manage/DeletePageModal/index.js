import * as React from 'react'
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle
} from '@material-ui/core'
import {
  StyledButton,
  StyledButtonGroup
} from '../../../../styles/button.module.css'
import { deletePage } from '../../../../redux/actions/Manage'
import Router from 'next/router'
import { useDispatch } from 'react-redux'

export default function DeletePageModal (props) {
  const dispatch = useDispatch()
  const [disabled, setDisabled] = React.useState(false)

  React.useEffect(() => {}, [disabled])
  const handleDelete = () => {
    dispatch(
      deletePage(props.pageId, status => {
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
            disabled={disabled}
            onClick={() => {
              handleDelete()
              setDisabled(true)
            }}
          >
            YES
          </StyledButton>
          <StyledButton variant='contained' onClick={props.onClose}>
            NO
          </StyledButton>
        </StyledButtonGroup>
      </DialogActions>
    </Dialog>
  )
}
