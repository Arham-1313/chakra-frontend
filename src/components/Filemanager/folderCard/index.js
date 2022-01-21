import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import FolderIcon from '@material-ui/icons/Folder'
import { setActiveItems } from '../../../../redux/actions/item/itemActions'
import { ITEM_TYPE } from '../../../constants'
import { useRouter } from 'next/router'
import { useStyles } from './index.css'
import { colors } from '../../../../styles/colors.module.css'
const FolderCard = ({ folder, index }) => {
  const dispatch = useDispatch()
  const router = useRouter()
  const styles = useStyles()
  const activeItems = useSelector(state => state.items.activeItems)

  const folderName =
    folder.folder_name.length > 12
      ? folder.folder_name.slice(0, 10) + '..'
      : folder.folder_name

  const handleSelect = e => {
    e.stopPropagation()
    if (e.ctrlKey) {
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
    const url = `/filemanager/${folder.id}`
    dispatch(setActiveItems([]))
    router.push(url)
  }

  return (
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
      >
        <div className={styles.folderIcon} onClick={handleSelect}>
          <FolderIcon
            fontSize='large'
            style={{ color: colors.ns7 }}
            name={'folder open'}
            onDoubleClick={handleDoubleClick}
          />
        </div>
        <div className={styles.folderName}>
          <p onDoubleClick={handleDoubleClick}>{folderName}</p>
        </div>
      </div>
    </div>
  )
}

export default FolderCard
