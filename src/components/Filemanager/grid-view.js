import React, { useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Filecard from './fileCard'

import FolderCard from './folderCard'
import { setActiveItems } from '../../../redux/actions/item/itemActions'

import { ITEM_TYPE } from '../../constants'
import { useHandleDownload } from '../../hooks/handleDownload'
import { Box } from '@material-ui/core'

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
  const handleDownload = useHandleDownload()

  const handleFileDoubleClick = file => {
    dispatch(setActiveItems([{ type: ITEM_TYPE.file, obj: file }]))
    handleDownload()
  }
  return (
    <div>
      <Box
        display='flex'
        flexWrap='wrap'
        // className='view-parent'
        ref={folderRef}
        onClick={handleReset}
      >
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
      </Box>
      {folders.length === 0 || files.length === 0 ? '' : <hr />}
      <Box display='flex' flexWrap='wrap' ref={fileRef} onClick={handleReset}>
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
      </Box>
    </div>
  )
}

export default GridView
