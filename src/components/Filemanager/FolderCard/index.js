import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import FolderIcon from '@material-ui/icons/Folder'
import { setActiveItems } from '../../../../redux/actions/Filemanager/Item/itemActions'
import { ITEM_TYPE } from '../../../constants'
import { useRouter } from 'next/router'
import { useStyles } from './index.css'
import { colors } from '../../../../styles/colors.module.css'
import { StyledTypographyIndigo } from '../../../../styles/typography.module.css'
import { Tooltip } from '@material-ui/core'

const FolderCard = ({ folder, index }) => {
  const dispatch = useDispatch()
  const router = useRouter()
  const styles = useStyles()
  const activeItems = useSelector(state => state.items.activeItems)
  const folderFullName = folder.folder_name
  const folderName =
    folder.folder_name.length > 12
      ? folder.folder_name.slice(0, 10) + '..'
      : folder.folder_name

  const handleSelect = e => {
    e.stopPropagation()
    if (e.ctrlKey || e.metaKey) {
      const newActiveItems = activeItems.some(
        elem => elem.obj.id === folder.id && elem.type === 'folder'
      )
        ? activeItems.filter(elem => elem.obj.id !== folder.id)
        : [...activeItems, { type: ITEM_TYPE.folder, obj: folder }]
      dispatch(setActiveItems(newActiveItems))
    } else {
      dispatch(setActiveItems([{ type: ITEM_TYPE.folder, obj: folder }]))
    }
  }
  const handleContextSelect = e => {
    const newActiveItems = activeItems.some(
      elem => elem.obj.id === folder.id && elem.type === 'folder'
    )
      ? activeItems
      : [{ type: ITEM_TYPE.folder, obj: folder }]
    dispatch(setActiveItems(newActiveItems))
    e.detail = 'folder-card'
  }

  const handleDoubleClick = () => {
    const url = `/fman/${folder.id}`
    dispatch(setActiveItems([]))
    router.push(url)
  }

  return (
    <Tooltip title={folderFullName}>
      <div
        id={`grid-card-${index}`}
        className={styles.folderCard}
        onContextMenu={handleContextSelect}
      >
        <div
          className={
            activeItems.some(
              elem => elem.obj.id === folder.id && elem.type == 'folder'
            )
              ? styles.folderActive
              : styles.folderInactive
          }
          onClick={handleSelect}
          onDoubleClick={handleDoubleClick}
        >
          <div className={styles.folderIcon}>
            <FolderIcon
              style={{ color: colors.ns7, fontSize: 55 }}
              name={'folder open'}
            />
          </div>
          <div className={styles.folderName}>
            <StyledTypographyIndigo>{folderName}</StyledTypographyIndigo>
          </div>
        </div>
      </div>
    </Tooltip>
  )
}

export default FolderCard
