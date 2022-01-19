import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  copyActiveItem,
  cutActiveItem,
  pasteItem,
  setActiveItems
} from '../../../redux/actions/item/itemActions'
import ConfirmModal from './confirmModal'
import EditModal from './edit-modal'
import { deleteFolder } from '../../../redux/actions/folder/folderActions'
import { deleteFile } from '../../../redux/actions/file/fileActions'
import { ITEM_TYPE } from '../../constants'
import ItemDetailsModal from './item-detail-modal'
import { handleDownload } from '../../utils/helperFunctions'
import { useGetIsRoot } from '../../hooks/getIsRoot'
import { StyledButton } from '../../../styles/button.module.css'
import { Menu, MenuItem, Paper } from '@material-ui/core'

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

  const handleClick = event => {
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
    <Paper className='navbar'>
      <div className='navbar-first'>
        {currentFolder && Object.keys(currentFolder).length > 0 && (
          <div className='crud-icon'>
            <StyledButton
              aria-controls={open ? 'menu-list-grow' : undefined}
              aria-haspopup='true'
              onClick={handleToggle}
            />
            <Menu
              id='simple-menu'
              anchorEl={anchorEl}
              keepMounted
              open={Boolean(anchorEl)}
              onClose={handleClose}
            >
              <MenuItem onClick={handleClose}>Create Folder</MenuItem>
              <MenuItem onClick={handleClose}>Upload Files</MenuItem>
            </Menu>
          </div>
        )}
      </div>
      <div className='navbar-first'>
        {activeItems.length === 1 && (
          <div className='crud-icon'>
            <StyledButton
              onClick={e => {
                e.stopPropagation()
                setShowDetailsModal(true)
              }}
              title='View details'
              icon='info'
              color='blue'
              inverted
              circular
            />
          </div>
        )}
        {activeItems.length === 1 && (
          <div className='crud-icon'>
            <StyledButton
              onClick={e => {
                e.stopPropagation()
                setShowEditModal(true)
              }}
              icon='edit'
              color='blue'
              inverted
              circular
            />
          </div>
        )}
        {activeItems.length === 1 && (
          <div className='crud-icon'>
            <StyledButton
              onClick={e => {
                e.stopPropagation()
                dispatch(cutActiveItem(activeItems[0]))
              }}
              icon='cut'
              color='blue'
              inverted
              circular
            />
          </div>
        )}
        {activeItems.length === 1 && (
          <div className='crud-icon'>
            <StyledButton
              onClick={e => {
                e.stopPropagation()
                dispatch(copyActiveItem(activeItems[0]))
              }}
              icon='copy'
              color='blue'
              inverted
              circular
            />
          </div>
        )}
        {isPastableItem && (
          <div className='crud-icon'>
            <StyledButton
              onClick={e => {
                e.stopPropagation()
                dispatch(pasteItem())
              }}
              icon='paste'
              color='blue'
              inverted
              circular
            />
          </div>
        )}

        {activeItems.length > 0 &&
          !activeItems.some(item => item.type === ITEM_TYPE.folder) && (
            <div className='crud-icon'>
              <StyledButton
                onClick={handleDownload}
                icon='download'
                color='blue'
                inverted
                circular
              />
            </div>
          )}
        {activeItems.length > 0 && (
          <div className='crud-icon'>
            <StyledButton
              onClick={e => {
                e.stopPropagation()
                setIsDelete(true)
              }}
              icon='trash'
              color='red'
              inverted
              circular
            />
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
      </div>
    </Paper>
  )
}

export default Bar
