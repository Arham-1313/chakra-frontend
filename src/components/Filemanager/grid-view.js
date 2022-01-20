import React, { useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Filecard from './file-card'

import FolderCard from './folder-card'
import { setActiveItems } from '../../../redux/actions/item/itemActions'

import { ITEM_TYPE } from '../../constants'

import { handleDownload } from '../../utils/helperFunctions'

const GridView = () => {
  const folderRef = useRef()
  const fileRef = useRef()
  const folders = useSelector(state => state.folders.Folders)
  const files = useSelector(state => state.files.Files)
  const dispatch = useDispatch()
  const handleReset = e => {
    if (e.target === folderRef.current || e.target === fileRef.current) {
      dispatch(setActiveItems([]))
    }
  }

  const handleFileDoubleClick = file => {
    dispatch(setActiveItems([{ type: ITEM_TYPE.file, obj: file }]))
    handleDownload()
  }
  return (
    <div>
      <div className='view-parent' ref={folderRef} onClick={handleReset}>
        {folders
          .sort(
            ({ id: previousID }, { id: currentID }) => previousID - currentID
          )
          .map((folder, index) => (
            <FolderCard
              key={index}
              index={index}
              id={folder.id}
              folderName={folder.folderName}
              isStarred={folder.starred}
              folder={folder}
            />
          ))}
      </div>
      {folders.length === 0 || files.length === 0 ? '' : <hr />}
      <div className='view-parent' ref={fileRef} onClick={handleReset}>
        {files &&
          files
            .sort(
              ({ id: previousID }, { id: currentID }) => previousID - currentID
            )
            .map((file, index) => (
              <Filecard
                key={index}
                index={index}
                file={file}
                handleDoubleClick={handleFileDoubleClick}
              />
            ))}
      </div>
    </div>
  )
}

export default GridView
