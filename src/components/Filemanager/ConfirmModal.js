import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle
} from '@material-ui/core'
import React from 'react'
import { StyledButton } from '../../../styles/button.module.css'
import {
  renderAs,
  StyledTypographyIndigo,
  StyledTypographyLight,
  StyledTypographyPewterBlue
} from '../../../styles/typography.module.css'

const modalTypes = item => ({
  normal: {},
  remove: {
    header: `Remove ${item}`,
    messeageObject: {
      main: <div>Are you sure you want to remove following {item} ?</div>,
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
  },
  restore: {
    header: `Restore ${item}`,
    messeageObject: {
      main: <>Are you sure you want to restore {item} to its last published version ?</>,
      extras: 'This will remove all changes made since the last publication of page'
    },
    buttonLabel: 'Restore',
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
  itemList = [],
  isDisabled = false
}) => {
  item = itemList.length > 1 ? item + 's' : item
  const stateObject = modalTypes(item)[type]
  const titleId = React.useId()
  return (
    <Dialog
      onClick={e => {
        e.stopPropagation()
      }}
      open={show}
      onClose={handleClose}
      aria-labelledby={titleId}
    >
      <DialogTitle id={titleId}>
        <StyledTypographyLight {...renderAs('span')}>
          {stateObject.header}
        </StyledTypographyLight>
      </DialogTitle>
      <DialogContent>
        {dialogMessage ? (
          <StyledTypographyIndigo>{dialogMessage}</StyledTypographyIndigo>
        ) : (
          <div>
            <StyledTypographyIndigo>
              {stateObject.messeageObject.main}
            </StyledTypographyIndigo>
            <StyledTypographyLight>
              {stateObject.messeageObject.extras}
            </StyledTypographyLight>
          </div>
        )}
        {dialogText ? (
          <StyledTypographyPewterBlue>{dialogText}</StyledTypographyPewterBlue>
        ) : itemList.length ? (
          itemList.map((elem, index) => (
            <div key={index}>
              <StyledTypographyPewterBlue>
                {elem}
              </StyledTypographyPewterBlue>
            </div>
          ))
        ) : (
          ''
        )}
      </DialogContent>
      <DialogActions>
        <StyledButton onClick={handleClose} variant='outlined'>
          Cancel
        </StyledButton>
        <StyledButton disabled = {isDisabled} onClick={handleSubmit} variant='contained'>
          {stateObject.buttonLabel}
        </StyledButton>
      </DialogActions>
    </Dialog>
  )
}
export default ConfirmModal
