import React, { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import TextField from '@material-ui/core/TextField'

import { renameFile } from '../../../redux/actions/file/fileActions'
import { renameFolder } from '../../../redux/actions/folder/folderActions'
import { createFolder } from '../../../redux/actions/folder/folderActions'
import { ITEM_TYPE } from '../../constants'
import { Dialog, DialogContent, DialogTitle } from '@material-ui/core'
import {
  checkFilesIfAlreadyExists,
  checkFolderIfAlreadyExists
} from '../../utils/helperFunctions'
// import toast from 'react-hot-toast'
import { StyledButton } from '../../../styles/button.module.css'

const modes = {
  RENAME_FILE: 1,
  RENAME_FOLDER: 2,
  CREATE_FOLDER: 3
}

const modeProps = {
  1: { action: renameFile, heading: 'Rename File', label: 'File Name' },
  2: { action: renameFolder, heading: 'Rename Folder', label: 'Folder Name' },
  3: { action: createFolder, heading: 'Create Folder', label: 'Folder Name' }
}

const EditModal = ({ showModal, close }) => {
  const [mode, setMode] = useState(modes.RENAME_FILE)
  const [name, setName] = useState('')
  const activeItems = useSelector(state => state.items.activeItems)
  const currentFolder = useSelector(state => state.folders.selectedFolder)
  const updateFilePending = useSelector(state => state.files.updateFilePending)
  const files = useSelector(state => state.files.Files)
  const folders = useSelector(state => state.folders.Folders)

  const inputRef = useRef(null)

  const dispatch = useDispatch()

  useEffect(() => {
    if (activeItems && activeItems.length === 1) {
      const item = activeItems[0]
      if (item.type === ITEM_TYPE.file) {
        setMode(modes.RENAME_FILE)
        setName(item.obj.file_name)
      } else {
        setMode(modes.RENAME_FOLDER)
        setName(item.obj.folder_name)
      }
    } else {
      setMode(modes.CREATE_FOLDER)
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
      mode === modes.RENAME_FILE &&
      checkFilesIfAlreadyExists(name, files, false)
    ) {
      // toast.error('A file already exists with that name')
    } else if (checkFolderIfAlreadyExists(name, folders)) {
      // toast.error('A folder already exists with that name')
    } else {
      if (name) {
        var formdata = new FormData()
        formdata.append(
          mode === modes.CREATE_FOLDER ? 'folder_name' : 'new_name',
          name
        )
        if (mode === modes.RENAME_FILE) {
          dispatch(renameFile(activeItems[0].obj.id, formdata))
        } else if (mode === modes.RENAME_FOLDER) {
          dispatch(renameFolder(activeItems[0].obj.id, formdata))
        } else {
          formdata.append('parent', currentFolder.id)
          dispatch(createFolder(formdata))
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
      size='large'
      open={showModal}
      closeOnEscape={true}
      closeOnDimmerClick={false}
      onClose={close}
      closeIcon
    >
      <DialogTitle>{modeProps[mode].heading}</DialogTitle>
      <DialogContent>
        <TextField
          ref={inputRef}
          label={modeProps[mode].label}
          value={name}
          name='name'
          onChange={handleChange}
          placeholder={modeProps[mode].label}
        ></TextField>
        <StyledButton
          loading={updateFilePending}
          type='submit'
          onClick={handleSubmit}
        >
          Submit
        </StyledButton>
      </DialogContent>
    </Dialog>
  )
}

export default EditModal
