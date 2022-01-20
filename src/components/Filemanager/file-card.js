import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FileIcon } from 'react-file-icon'
import { setActiveItems } from '../../../redux/actions/item/itemActions'

import { getFileExtension } from '../../utils/helperFunctions'
import { ITEM_TYPE, FILE_TYPES } from '../../constants'

const Filecard = ({ file, index, handleDoubleClick }) => {
  const dispatch = useDispatch()
  const activeItems = useSelector(state => state.items.activeItems)
  const currentFolder = useSelector(state => state.folders.selectedFolder)
  const viewingSharedItems = useSelector(
    state => state.items.viewingSharedItems
  )
  const extension = getFileExtension(file.file_name)
  const fileName =
    file.file_name.length > 12
      ? file.file_name.slice(0, 9) + '..'
      : file.file_name

  const handleSelect = e => {
    e.stopPropagation()
    dispatch(setActiveItems([{ type: ITEM_TYPE.file, obj: file }]))
  }

  const handleContextSelect = e => {
    const newActiveItems = activeItems.some(
      elem => elem.obj.id === file.id && elem.type === 'file'
    )
      ? activeItems
      : [{ type: ITEM_TYPE.file, obj: file }]
    dispatch(setActiveItems(newActiveItems))
    e.detail = 'file-card'
  }
  return (
    <div id={`grid-card-${index}`} className='file-card'>
      <div
        onClick={e => handleSelect(e)}
        onContextMenu={handleContextSelect}
        onDoubleClick={() => {
          handleDoubleClick(file, index)
        }}
        className={`'file-icon' ${
          activeItems.some(
            elem => elem.obj.id === file.id && elem.type === 'file'
          )
            ? 'file-active'
            : 'file-inactive'
        }`}
      >
        <FileIcon {...FILE_TYPES[extension]} extension={extension} />
        <div className='file-name'>{fileName}</div>
      </div>
    </div>
  )
}

export default Filecard
