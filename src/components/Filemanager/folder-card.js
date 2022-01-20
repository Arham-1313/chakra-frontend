import React, { useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import FolderIcon from '@material-ui/icons/Folder'
import { setActiveItems } from '../../../redux/actions/item/itemActions'
import { ITEM_TYPE } from '../../constants'
import { useRouter } from 'next/router'

const FolderCard = ({ folder, index }) => {
  const dispatch = useDispatch()
  const router = useRouter()
  const gridViewActiveIndex = useSelector(
    state => state.files.gridViewActiveIndex
  )
  const activeItems = useSelector(state => state.items.activeItems)
  const viewingSharedItems = useSelector(
    state => state.items.viewingSharedItems
  )
  const ref = useRef(null)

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
      className='file-card'
      onContextMenu={handleContextSelect}
    >
      <div
        className={
          activeItems.some(
            elem => elem.obj.id === folder.id && elem.type == 'folder'
          )
            ? 'folder-active'
            : 'folder-inactive'
        }
      >
        <div className='folder-icon' onClick={handleSelect}>
          <FolderIcon
            size='huge'
            color='grey'
            name={'folder open'}
            onDoubleClick={handleDoubleClick}
          />
        </div>
        <div className='folder-name'>
          <p onDoubleClick={handleDoubleClick}>{folderName}</p>
        </div>
      </div>
    </div>
  )
}

export default FolderCard
