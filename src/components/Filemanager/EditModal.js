import React, { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import TextField from '@material-ui/core/TextField'

import { renameFile } from '../../../redux/actions/Filemanager/File/fileActions'
import { renameFolder } from '../../../redux/actions/Filemanager/Folder/folderActions'
import { createFolder } from '../../../redux/actions/Filemanager/Folder/folderActions'
import { ITEM_TYPE, fileFolderEditMode } from '../../constants'
import { Dialog, DialogContent, DialogTitle } from '@material-ui/core'
import {
  checkFilesIfAlreadyExists,
  checkFolderIfAlreadyExists
} from '../../utils/helperFunctions'
import { StyledButton } from '../../../styles/button.module.css'
import { renderAs, StyledTypographyIndigo } from '../../../styles/typography.module.css'
import { useToast } from '../../hooks/toastProvider'

const modeProps = {
  [fileFolderEditMode.RENAME_FILE]: {
    action: renameFile,
    heading: 'Rename File',
    label: 'File Name'
  },
  [fileFolderEditMode.RENAME_FOLDER]: {
    action: renameFolder,
    heading: 'Rename Folder',
    label: 'Folder Name'
  },
  [fileFolderEditMode.CREATE_FOLDER]: {
    action: createFolder,
    heading: 'Create Folder',
    label: 'Folder Name'
  }
}

const EditModal = ({ showModal, close }) => {
  const titleId = React.useId()
  const { generateToast } = useToast()

  const [mode, setMode] = useState(fileFolderEditMode.RENAME_FILE)
  const [name, setName] = useState('')
  const activeItems = useSelector(state => state.items.activeItems)
  const currentFolder = useSelector(state => state.folders.selectedFolder)
  const files = useSelector(state => state.files.Files)
  const folders = useSelector(state => state.folders.Folders)

  const inputRef = useRef(null)

  const dispatch = useDispatch()

  useEffect(() => {
    if (activeItems && activeItems.length === 1) {
      const item = activeItems[0]
      if (item.type === ITEM_TYPE.file) {
        setMode(fileFolderEditMode.RENAME_FILE)
        setName(item.obj.file_name)
      } else {
        setMode(fileFolderEditMode.RENAME_FOLDER)
        setName(item.obj.folder_name)
      }
    } else {
      setMode(fileFolderEditMode.CREATE_FOLDER)
      setName('')
    }
  }, [activeItems])

  useEffect(() => {
    if (showModal) {
      if (inputRef.current) {
        inputRef.current.focus()
      }
    }
  }, [showModal])

  const handleChange = e => {
    const value = e.target.value
    setName(value)
  }

  const handleSubmit = e => {
    e.preventDefault()

    if (
      mode === fileFolderEditMode.RENAME_FILE &&
      checkFilesIfAlreadyExists(name, files, false)
    ) {
      generateToast('error', 'A file already exists with that name')
    } else if (checkFolderIfAlreadyExists(name, folders)) {
      generateToast('error', 'A folder already exists with that name')
    } else {
      if (name) {
        var formdata = new FormData()
        formdata.append(
          mode === fileFolderEditMode.CREATE_FOLDER
            ? 'folder_name'
            : 'new_name',
          name
        )
        if (mode === fileFolderEditMode.RENAME_FILE) {
          dispatch(
            renameFile(activeItems[0].obj.id, formdata, status => {
              status === 'error' &&
                generateToast(
                  'error',
                  'Error occurred in updating the requested file'
                )
            })
          )
        } else if (mode === fileFolderEditMode.RENAME_FOLDER) {
          dispatch(
            renameFolder(activeItems[0].obj.id, formdata, status => {
              status === 'error' &&
                generateToast('error', 'Error occurred in updating folder')
            })
          )
        } else {
          formdata.append('parent', currentFolder.id)
          dispatch(
            createFolder(formdata, status => {
              status === 'error' &&
                generateToast('error', 'Error occurred in creating folder')
            })
          )
        }
        handleSuccess()
      }
    }
  }

  const handleSuccess = () => {
    setName('')
    close()
  }

  return (
    <Dialog
      onClick={e => {
        e.stopPropagation()
      }}
      open={showModal}
      onClose={close}
      aria-labelledby={titleId}
    >
      <DialogTitle id={titleId}>
        <StyledTypographyIndigo {...renderAs('span')}>
          {modeProps[mode].heading}
        </StyledTypographyIndigo>
      </DialogTitle>
      <DialogContent>
        <TextField
          ref={inputRef}
          label={modeProps[mode].label}
          value={name}
          name='name'
          onChange={handleChange}
          placeholder={modeProps[mode].label}
        ></TextField>
        <StyledButton type='submit' variant='contained' onClick={handleSubmit}>
          Submit
        </StyledButton>
      </DialogContent>
    </Dialog>
  )
}

export default EditModal
