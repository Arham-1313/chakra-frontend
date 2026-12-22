import React, { useState } from 'react'
import {
  checkFilesIfAlreadyExists,
  getFileExtension,
} from '../../utils/helperFunctions'
import { StyledButton } from '../../../styles/button.module.css'
import { Box, Menu, MenuItem } from '@material-ui/core'
import { uploadFile } from '../../../redux/actions/Filemanager/File/fileActions'
import { getFolder } from '../../../redux/actions/Filemanager/Folder/folderActions'
import { useDispatch, useSelector } from 'react-redux'
import { StyledTypographyIndigo } from '../../../styles/typography.module.css'
import UploadFilesModal from '../Manage/Upload'
import { useEditModal } from '../../hooks/editModalProvider'
import { VALID_STATIC_FILE_TYPES } from '../../constants'
import { useToast } from '../../hooks/toastProvider'

import SubDomainRequestModal from './SubDomain'

const Header = () => {
  const [anchorEl, setAnchorEl] = useState(null)
  const { generateToast } = useToast()
  const [showModalCreateFileModal, setShowCreateFileModal] = useState(false)
  const [files, setFiles] = useState([])
  const currentFolder = useSelector(state => state.folders.selectedFolder)
  const uploadFilePending = useSelector(state => state.files.uploadFilePending)
  const dispatch = useDispatch()
  const { setShowEditModal } = useEditModal()
  const [isUnzip, setIsUnzip] = useState(false)
  const handleSubmit = e => {
    e.preventDefault()
    if (!checkFilesIfAlreadyExists(files, currentFolder.files, true)) {
      if (files.length) {
        files.forEach(file => {
          const formdata = new FormData()
          formdata.append(`upload`, file)
          formdata.append('file_name', file.name)
          formdata.append('folder', parseInt(currentFolder.id))
          const unZip = isUnzip && getFileExtension(file.name) == 'zip'
          dispatch(uploadFile(formdata, unZip, handleSuccess))
        })
      }
    } else {
      generateToast('error', 'A file already exists with that name')
    }
  }
  const handleSuccess = () => {
    const id = currentFolder.id
    dispatch(
      getFolder(id, status => {
        status === 'error' &&
          generateToast('error', 'Error occurred in fetching requested folder')
      })
    )
    setFiles([])
    setShowCreateFileModal(false)
  }

  const handleToggle = event => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }
  return (
    <Box
      display='flex'
      justifyContent='space-between'
      margin='1rem'
      marginBottom='0'
    >
      <StyledTypographyIndigo>
        Add and manage your hosted files
      </StyledTypographyIndigo>
      <Box 
        display='flex'
        justifyContent='space-between'
      >
      <Box>
      <SubDomainRequestModal />
      </Box>
      {currentFolder && Object.keys(currentFolder).length > 0 && (
        <div>
          <StyledButton
            id='basic-button'
            aria-controls={open ? 'basic-menu' : undefined}
            aria-haspopup='true'
            aria-expanded={open ? 'true' : undefined}
            onClick={handleToggle}
            variant='outlined'
          >
            <StyledTypographyIndigo>New</StyledTypographyIndigo>
          </StyledButton>
          <Menu
            id='simple-menu'
            anchorEl={anchorEl}
            keepMounted
            open={Boolean(anchorEl)}
            onClose={handleClose}
          >
            <MenuItem
              onClick={() => {
                setShowEditModal(true)
                handleClose()
              }}
            >
              <StyledTypographyIndigo>Create Folder</StyledTypographyIndigo>
            </MenuItem>
            <MenuItem
              onClick={() => {
                setShowCreateFileModal(true)
                handleClose()
              }}
            >
              <StyledTypographyIndigo>Upload Files</StyledTypographyIndigo>
            </MenuItem>
          </Menu>
          <UploadFilesModal
            files={files}
            setFiles={setFiles}
            isMultiple={true}
            handleUpload={handleSubmit}
            show={showModalCreateFileModal}
            loading={uploadFilePending}
            acceptedFiles={
              !currentFolder.is_website_uploadable
                ? VALID_STATIC_FILE_TYPES.join(', ')
                : undefined
            }
            onHide={() => {
              setShowCreateFileModal(false)
            }}
            isUnzip={isUnzip}
            setIsUnzip={setIsUnzip}
            showUnZippingOption={currentFolder.is_website_uploadable}
            label='Click or drag files to upload'
          />
        </div>
      )}
      </Box>
    </Box>
  )
}

export default Header
