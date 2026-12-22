import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from '@material-ui/core'
import { renderAs, StyledTypographyDark } from '../../../styles/typography.module.css'

import {
  getFileContent,
  updateFileContent,
} from '../../../redux/actions/Filemanager/File/fileActions'
import { StyledButton } from '../../../styles/button.module.css'
import { ITEM_TYPE } from '../../constants'

const ContentEditModal = ({ showModal = false, close = () => {} }) => {
  const titleId = React.useId()
  const activeItems = useSelector(state => state.items.activeItems)
  const [activeItem, setActiveItem] = useState(null)
  const activeFileContent = useSelector(state => state.files.activeFileContent)
  const [fileContent, setFileContent] = useState("")

  const dispatch = useDispatch()

  useEffect(() => {
    if (activeItems.length === 1) {
      setActiveItem(activeItems[0])
    }
  }, [activeItems])

  useEffect(() => {
    if (showModal && activeItem && activeItem.type === ITEM_TYPE.file) {
      dispatch(getFileContent(activeItem.obj.id))
    }
  }, [showModal,activeItem, dispatch])

  useEffect(() => {
    setFileContent(activeFileContent)
  }, [activeFileContent])

  const handleClose = () => {
    setFileContent("")
    close()
  }
  const handleSubmit = () => {
    dispatch(
      updateFileContent(activeItem.obj.id, { new_content: fileContent }, () => {
        handleClose()
      })
    )
  }
  const handleChange = (e, f) => {
    setFileContent(e.target.value)
  }
  return (
    <Dialog
      onClick={e => {
        e.stopPropagation()
      }}
      fullWidth
      maxWidth={'xl'}
      open={showModal}
      onClose={close}
      aria-labelledby={titleId}
    >
      <DialogTitle id={titleId}>
        {activeItem && activeItem.obj && (
          <StyledTypographyDark {...renderAs('span')}>
            {' '}
            Edit {activeItem.obj.file_name}
          </StyledTypographyDark>
        )}
      </DialogTitle>
      <DialogContent>
        <TextField
          fullWidth
          id='standard-multiline-flexible'
          label='Multiline'
          multiline
          value={fileContent}
          onChange={handleChange}
          variant='standard'
        />
      </DialogContent>
      <DialogActions>
        <StyledButton onClick={handleClose} variant='outlined'>
          Cancel
        </StyledButton>
        <StyledButton onClick={handleSubmit} variant='contained'>
          Update
        </StyledButton>
      </DialogActions>
    </Dialog>
  )
}

export default ContentEditModal
