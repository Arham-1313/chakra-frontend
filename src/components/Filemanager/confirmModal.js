import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle
} from '@material-ui/core'
import React from 'react'
import { StyledButton } from '../../../styles/button.module.css'
import DeleteForeverIcon from '@material-ui/icons/DeleteForever'
const modalTypes = item => ({
  normal: {},
  remove: {
    header: `Remove ${item}`,
    messeageObject: {
      main: (
        <>
          <DeleteForeverIcon Color='red' />
          Are you sure you want to remove following {item} ?
        </>
      ),
      extras: ''
    },
    buttonColor: 'negative',
    buttonLabel: 'Remove'
  },
  save: {
    header: `Save ${item}`,
    messeageObject: {
      main: <>Are you sure you want to save {item} ?</>,
      extras: ''
    },
    buttonLabel: 'Save',
    buttonColor: 'positive'
  },
  update: {
    header: `Update ${item}`,
    messeageObject: {
      main: <>Are you sure you want to update {item} ?</>,
      extras: ''
    },
    buttonLabel: 'Update',
    buttonColor: 'positive'
  },
  reject: {
    header: `Reject ${item}`,
    messeageObject: {
      main: <>Are you sure you want to Reject {item} ?</>,
      extras: ''
    },
    buttonLabel: 'Reject',
    buttonColor: 'negative'
  },
  cancel: {
    header: `Cancel ${item}`,
    messeageObject: {
      main: <>Are you sure you want to cancel {item} ?</>,
      extras: ''
    },
    buttonLabel: 'Cancel',
    buttonColor: 'negative'
  }
})

const ConfirmModal = ({
  show = true,
  handleClose = () => {},
  handleSubmit = () => {},
  type = 'remove',
  item = 'task',
  dialogText = '',
  dialogMessage = '',
  itemList = []
}) => {
  item = itemList.length > 1 ? item + 's' : item
  const stateObject = modalTypes(item)[type]
  return (
    <Dialog
      onClick={e => {
        e.stopPropagation()
      }}
      open={show}
      onClose={handleClose}
    >
      <DialogTitle>{stateObject.header}</DialogTitle>
      <DialogContent>
        <DialogContentText>
          {dialogMessage ? (
            <h1>{dialogMessage}</h1>
          ) : (
            <>
              <h1 className='d-inline-block'>
                {stateObject.messeageObject.main}
              </h1>
              <h1 className='pl-1 d-flex justify-content-center fw-bold'>
                {stateObject.messeageObject.extras}
              </h1>
            </>
          )}
        </DialogContentText>
        {dialogText ? (
          <p>{dialogText}</p>
        ) : itemList.length ? (
          itemList.map((elem, index) => <p key={index}>{elem}</p>)
        ) : (
          ''
        )}
      </DialogContent>
      <DialogActions>
        <StyledButton onClick={handleClose}>Cancel</StyledButton>
        <StyledButton
          onClick={handleSubmit}
          positive={stateObject.buttonColor === 'positive'}
          negative={stateObject.buttonColor === 'negative'}
        >
          {stateObject.buttonLabel}
        </StyledButton>
      </DialogActions>
    </Dialog>
  )
}
export default ConfirmModal
