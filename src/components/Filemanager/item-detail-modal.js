import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow
} from '@material-ui/core'
import { StyledButton } from '../../../styles/button.module.css'

const ItemDetailsModal = ({ showModal, close }) => {
  const [activeItem, setActiveItem] = useState(null)
  const activeItems = useSelector(state => state.items.activeItems)
  const currentFolder = useSelector(state => state.folders.selectedFolder)

  useEffect(() => {
    if (activeItems.length === 1) {
      setActiveItem(activeItems[0])
    }
  }, [activeItems])

  return (
    <Dialog
      onClick={e => {
        e.stopPropagation()
      }}
      size='tiny'
      open={showModal}
      closeOnEscape={true}
      closeOnDimmerClick={true}
      onClose={close}
      closeIcon
    >
      <DialogTitle>
        <div className='detail-div'>
          <div className='detail-icon'>
            <StyledButton
              circular
              icon='info'
              color='blue'
              className='detail-icon'
            />
          </div>
          <div>Details</div>
        </div>
      </DialogTitle>
      <DialogContent>
        <TableContainer>
          <Table unstackable>
            <TableBody>
              <TableRow>
                <TableCell>Type</TableCell>
                <TableCell>{activeItem ? activeItem.type : ''}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>
                  {activeItem
                    ? activeItem.type === 'file'
                      ? activeItem.obj.file_name
                      : activeItem.obj.folder_name
                    : ''}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Location</TableCell>
                <TableCell>
                  {currentFolder ? currentFolder.folder_name : ''}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </DialogContent>
    </Dialog>
  )
}

export default ItemDetailsModal
