import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  copyActiveItem,
  cutActiveItem,
  pasteItem,
  setActiveItems,
} from '../../../redux/actions/Filemanager/Item/itemActions'
import InfoIcon from '@material-ui/icons/Info'
import EditIcon from '@material-ui/icons/Edit'
import DescriptionIcon from '@material-ui/icons/Description'
import FileCopyIcon from '@material-ui/icons/FileCopy'
import CloudDownloadIcon from '@material-ui/icons/CloudDownload'
import DeleteIcon from '@material-ui/icons/Delete'
import ConfirmModal from './ConfirmModal'
import { deleteFolder } from '../../../redux/actions/Filemanager/Folder/folderActions'
import { deleteFile } from '../../../redux/actions/Filemanager/File/fileActions'
import { ITEM_TYPE } from '../../constants'
import ItemDetailsModal from './ItemDetailModal'
import { useGetIsRoot } from '../../hooks/getIsRoot'
import { Box, IconButton, Tooltip } from '@material-ui/core'
import { useHandleDownload } from '../../hooks/handleDownload'

import SvgIcon from '@material-ui/core/SvgIcon'
import CutIcon from '../../../public/assets/cut.svg'
import CopyIcon from '../../../public/assets/copy.svg'
import { useEditModal } from '../../hooks/editModalProvider'
import { useToast } from '../../hooks/toastProvider'
import ContentEditModal from './ContentEditModal'

const ItemOptions = () => {
  const { generateToast } = useToast()
  const currentFolder = useSelector(state => state.folders.selectedFolder)
  const activeItems = useSelector(state => state.items.activeItems)
  const cutCopyItem = useSelector(state => state.items.cutCopyItem)
  const dispatch = useDispatch()
  const isRoot = useGetIsRoot()
  const [isDelete, setIsDelete] = useState(false)
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const handleDownload = useHandleDownload()
  const { setShowEditModal } = useEditModal()
  const [showContentModal, setShowContentModal] = useState(false)
  const handleDelete = () => {
    activeItems.forEach(item => {
      if (item.type === ITEM_TYPE.file) {
        dispatch(
          deleteFile(item.obj.id, status => {
            status === 'error' &&
              generateToast(
                'error',
                'Error occurred in deleting the request file'
              )
          })
        )
      } else {
        dispatch(
          deleteFolder(item.obj.id, status => {
            status === 'error' &&
              generateToast('error', 'Error occurred in deleting folder')
          })
        )
      }
    })
    dispatch(setActiveItems([]))
    setIsDelete(false)
  }

  const canPasteItemHere = () => {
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
  const isPastableItem = canPasteItemHere()
  return (
    <Box display='flex' height='2rem'>
      {activeItems.length === 1 && (
        <>
          <div>
            <Tooltip title='Info'>
              <IconButton
                onClick={e => {
                  e.stopPropagation()
                  setShowDetailsModal(true)
                }}
              >
                <InfoIcon />
              </IconButton>
            </Tooltip>
          </div>
          {!isRoot && (
            <>
              {activeItems[0].type === ITEM_TYPE.file && (
                <div>
                  <Tooltip title='Edit content'>
                    <IconButton
                      onClick={e => {
                        e.stopPropagation()
                        setShowContentModal(true)
                      }}
                    >
                      <EditIcon />
                    </IconButton>
                  </Tooltip>
                </div>
              )}
              <div>
                <Tooltip title='Rename'>
                  <IconButton
                    onClick={e => {
                      e.stopPropagation()
                      setShowEditModal(true)
                    }}
                  >
                    <DescriptionIcon />
                  </IconButton>
                </Tooltip>
              </div>

              <div>
                <Tooltip title='Cut'>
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
                </Tooltip>
              </div>

              <div>
                <Tooltip title='Copy'>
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
                </Tooltip>
              </div>
            </>
          )}
        </>
      )}

      {isPastableItem && (
        <div>
          <Tooltip title='Paste'>
            <IconButton
              onClick={e => {
                e.stopPropagation()
                dispatch(
                  pasteItem(status => {
                    status === 'error' &&
                      generateToast('error', 'Cannot paste to root position')
                  })
                )
              }}
            >
              <FileCopyIcon />
            </IconButton>
          </Tooltip>
        </div>
      )}

      {activeItems.length > 0 &&
        activeItems.some(item => item.type === ITEM_TYPE.folder) && (
          <div>
            <Tooltip title='Download'>
              <IconButton onClick={handleDownload}>
                <CloudDownloadIcon />
              </IconButton>
            </Tooltip>
          </div>
        )}
      {!isRoot && activeItems.length > 0 && (
        <div>
          <Tooltip title='Delete'>
            <IconButton
              onClick={e => {
                e.stopPropagation()
                setIsDelete(true)
              }}
            >
              <DeleteIcon />
            </IconButton>
          </Tooltip>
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
      {
        <ContentEditModal
          showModal={showContentModal}
          close={() => {
            setShowContentModal(false)
          }}
        />
      }
      <ItemDetailsModal
        showModal={showDetailsModal}
        close={() => {
          setShowDetailsModal(false)
        }}
      />
    </Box>
  )
}

export default ItemOptions
