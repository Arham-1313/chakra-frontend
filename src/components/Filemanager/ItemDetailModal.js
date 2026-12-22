import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow
} from '@material-ui/core'
import {
  renderAs,
  StyledTypographyDark,
  StyledTypographyIndigo,
  StyledTypographyPewterBlue
} from '../../../styles/typography.module.css'
import Link from 'next/link'

const ItemDetailsModal = ({ showModal, close }) => {
  const titleId = React.useId()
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
      open={showModal}
      onClose={close}
      aria-labelledby={titleId}
    >
      <DialogTitle id={titleId}>
        <StyledTypographyDark {...renderAs('span')}> Details</StyledTypographyDark>
      </DialogTitle>
      <DialogContent>
        <TableContainer>
          <Table>
            <TableBody>
              <TableRow>
                <TableCell>
                  <StyledTypographyIndigo>Type</StyledTypographyIndigo>
                </TableCell>
                <TableCell>
                  <StyledTypographyPewterBlue>
                    {activeItem ? activeItem.type : ''}
                  </StyledTypographyPewterBlue>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  <StyledTypographyIndigo>Name</StyledTypographyIndigo>
                </TableCell>
                <TableCell>
                  <StyledTypographyPewterBlue>
                    {activeItem
                      ? activeItem.type === 'file'
                        ? activeItem.obj.file_name
                        : activeItem.obj.folder_name
                      : ''}
                  </StyledTypographyPewterBlue>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  <StyledTypographyIndigo>Location</StyledTypographyIndigo>
                </TableCell>
                <TableCell>
                  <StyledTypographyPewterBlue>
                    {currentFolder ? currentFolder.folder_name : ''}
                  </StyledTypographyPewterBlue>
                </TableCell>
              </TableRow>
              {activeItem && activeItem.obj.link && (
                <TableRow>
                  <TableCell>
                    <StyledTypographyIndigo>Link</StyledTypographyIndigo>
                  </TableCell>
                  <TableCell>
                    <Link href={activeItem ? activeItem.obj.link : ''} target='_blank'>
                      <StyledTypographyPewterBlue>
                        {activeItem ? activeItem.obj.link : ''}
                      </StyledTypographyPewterBlue>
                    </Link>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </DialogContent>
    </Dialog>
  )
}

export default ItemDetailsModal
