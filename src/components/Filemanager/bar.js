import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  copyActiveItem,
  cutActiveItem,
  pasteItem,
  setActiveItems
} from '../../../redux/actions/item/itemActions'
import InfoIcon from '@material-ui/icons/Info'
import EditIcon from '@material-ui/icons/Edit'
import FileCopyIcon from '@material-ui/icons/FileCopy'
import CloudDownloadIcon from '@material-ui/icons/CloudDownload'
import DeleteIcon from '@material-ui/icons/Delete'
import ConfirmModal from './confirmModal'
import EditModal from './edit-modal'
import {
  deleteFolder,
  getFolder
} from '../../../redux/actions/folder/folderActions'
import { deleteFile, uploadFile } from '../../../redux/actions/file/fileActions'
import { ITEM_TYPE } from '../../constants'
import ItemDetailsModal from './item-detail-modal'
import { useGetIsRoot } from '../../hooks/getIsRoot'
import { StyledButton } from '../../../styles/button.module.css'
import { Box, IconButton, Menu, MenuItem, Paper } from '@material-ui/core'
import { useHandleDownload } from '../../hooks/handleDownload'
import UploadFileModal from './uploadFileModal'
import { checkFilesIfAlreadyExists } from '../../utils/helperFunctions'
import SvgIcon from '@material-ui/core/SvgIcon'
import CutIcon from '../../../public/assets/cut.svg'
import CopyIcon from '../../../public/assets/copy.svg'
const Bar = () => {
  const currentFolder = useSelector(state => state.folders.selectedFolder)
  const activeItems = useSelector(state => state.items.activeItems)
  const cutCopyItem = useSelector(state => state.items.cutCopyItem)
  const dispatch = useDispatch()
  const [anchorEl, setAnchorEl] = useState(null)
  const isRoot = useGetIsRoot()
  const [isDelete, setIsDelete] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const handleDownload = useHandleDownload()
  const [showModalCreateFileModal, setShowCreateFileModal] = useState(false)
  const [files, setFiles] = useState([])
  const uploadFilePending = useSelector(state => state.files.uploadFilePending)

  const handleSubmit = e => {
    e.preventDefault()
    if (!checkFilesIfAlreadyExists(files, currentFolder.files, true)) {
      if (files.length) {
        files.forEach(file => {
          const formdata = new FormData()
          formdata.append(`upload`, file)
          formdata.append('file_name', file.name)
          formdata.append('folder', parseInt(currentFolder.id))
          dispatch(uploadFile(formdata, handleSuccess))
        })
      }
    } else {
      // toast.error('A file already exists with that name')
    }
  }
  const handleSuccess = () => {
    const id = currentFolder.id
    dispatch(getFolder(id))
    setFiles([])
    setShowCreateFileModal(false)
  }

  const handleToggle = event => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const handleDelete = () => {
    activeItems.forEach(item => {
      if (item.type === ITEM_TYPE.file) {
        dispatch(deleteFile(item.obj.id))
      } else {
        dispatch(deleteFolder(item.obj.id))
      }
    })
    dispatch(setActiveItems([]))
    setIsDelete(false)
  }

  const getIsPastableItem = () => {
    if (isRoot || Object.keys(cutCopyItem).length === 0) return false
    if (
      cutCopyItem.type === ITEM_TYPE.file &&
      cutCopyItem.obj.folder === currentFolder.id
    )
      return false
    if (
      cutCopyItem.type === ITEM_TYPE.folder &&
      cutCopyItem.obj.parent === currentFolder.id
    )
      return false
    return true
  }
  const isPastableItem = getIsPastableItem()
  return (
    <Box
      borderBottom={1}
      display='flex'
      height='3rem'
      justifyContent='space-between'
    >
      <Box display='flex'>
        {currentFolder && Object.keys(currentFolder).length > 0 && (
          <div>
            <StyledButton
              id='basic-button'
              aria-controls={open ? 'basic-menu' : undefined}
              aria-haspopup='true'
              aria-expanded={open ? 'true' : undefined}
              onClick={handleToggle}
            >
              New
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
                Create Folder
              </MenuItem>
              <MenuItem
                onClick={() => {
                  setShowCreateFileModal(true)
                  handleClose()
                }}
              >
                Upload Files
              </MenuItem>
            </Menu>
          </div>
        )}
      </Box>
      <Box display='flex'>
        {activeItems.length === 1 && (
          <div>
            <IconButton
              onClick={e => {
                e.stopPropagation()
                setShowDetailsModal(true)
              }}
            >
              <InfoIcon />
            </IconButton>
          </div>
        )}
        {activeItems.length === 1 && (
          <div>
            <IconButton
              onClick={e => {
                e.stopPropagation()
                setShowEditModal(true)
              }}
            >
              <EditIcon />
            </IconButton>
          </div>
        )}
        {activeItems.length === 1 && !isRoot && (
          <div>
            <IconButton
              onClick={e => {
                e.stopPropagation()
                dispatch(cutActiveItem(activeItems[0]))
              }}
            >
              <SvgIcon>
                <CutIcon />
              </SvgIcon>
            </IconButton>
          </div>
        )}
        {activeItems.length === 1 && !isRoot && (
          <div>
            <IconButton
              onClick={e => {
                e.stopPropagation()
                dispatch(copyActiveItem(activeItems[0]))
              }}
            >
              <SvgIcon>
                <CopyIcon />
              </SvgIcon>
            </IconButton>
          </div>
        )}
        {isPastableItem && (
          <div>
            <IconButton
              onClick={e => {
                e.stopPropagation()
                dispatch(pasteItem())
              }}
            >
              <FileCopyIcon />
            </IconButton>
          </div>
        )}

        {activeItems.length > 0 &&
          !activeItems.some(item => item.type === ITEM_TYPE.folder) && (
            <div>
              <IconButton onClick={handleDownload}>
                <CloudDownloadIcon />
              </IconButton>
            </div>
          )}
        {activeItems.length > 0 && (
          <div>
            <IconButton
              onClick={e => {
                e.stopPropagation()
                setIsDelete(true)
              }}
            >
              <DeleteIcon />
            </IconButton>
          </div>
        )}

        {isDelete && (
          <ConfirmModal
            show={isDelete}
            handleClose={() => {
              setIsDelete(false)
            }}
            handleSubmit={handleDelete}
            item={Array.from(new Set(activeItems.map(item => item.type))).join(
              ' and '
            )}
            itemList={activeItems.map(
              item => item.obj.file_name || item.obj.folder_name
            )}
          />
        )}
        <EditModal
          showModal={showEditModal}
          close={() => {
            setShowEditModal(false)
          }}
        />

        <ItemDetailsModal
          showModal={showDetailsModal}
          close={() => {
            setShowDetailsModal(false)
          }}
        />
        <UploadFileModal
          isMultiple={false}
          files={files}
          isUploading={uploadFilePending}
          setFiles={setFiles}
          show={showModalCreateFileModal}
          onHide={() => {
            setShowCreateFileModal(false)
          }}
          handleUpload={e => {
            handleSubmit(e)
          }}
        />
      </Box>
    </Box>
  )
}

export default Bar
