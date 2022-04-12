import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FileIcon } from 'react-file-icon'
import { setActiveItems } from '../../../../redux/actions/Filemanager/Item/itemActions'
import { useStyles } from './index.css'
import { getFileExtension } from '../../../utils/helperFunctions'
import { ITEM_TYPE, FILE_TYPES } from '../../../constants'
import { StyledTypographyIndigo } from '../../../../styles/typography.module.css'
import { Tooltip } from '@material-ui/core'

const Filecard = ({ file, index, handleDoubleClick }) => {
  const styles = useStyles()
  const dispatch = useDispatch()
  const activeItems = useSelector(state => state.items.activeItems)
  const extension = getFileExtension(file.file_name)
  const fileFullName = file.file_name
  const fileName =
    file.file_name.length > 12
      ? file.file_name.slice(0, 9) + '..'
      : file.file_name

  const handleSelect = e => {
    e.stopPropagation()
    dispatch(setActiveItems([{ type: ITEM_TYPE.file, obj: file }]))

    if (e.ctrlKey || e.metaKey) {
      const newActiveItems = activeItems.some(
        elem => elem.obj.id === file.id && elem.type == 'file'
      )
        ? activeItems.filter(elem => elem.obj.id !== file.id)
        : [...activeItems, { type: ITEM_TYPE.file, obj: file }]
      dispatch(setActiveItems(newActiveItems))
    } else {
      dispatch(setActiveItems([{ type: ITEM_TYPE.file, obj: file }]))
    }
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
    <div id={`grid-card-${index}`} className={styles.fileCard}>
      <Tooltip title={fileFullName}>
        <div
          onClick={e => handleSelect(e)}
          onContextMenu={handleContextSelect}
          onDoubleClick={() => {
            handleDoubleClick(file, index)
          }}
          className={`${styles.fileIcon} ${
            activeItems.some(
              elem => elem.obj.id === file.id && elem.type === 'file'
            )
              ? styles.fileActive
              : styles.fileInactive
          }`}
        >
          <div style={{ width: '4rem' }}>
            <FileIcon {...FILE_TYPES[extension]} extension={extension} />
          </div>
          <StyledTypographyIndigo className={styles.fileName}>
            {fileName}
          </StyledTypographyIndigo>
        </div>
      </Tooltip>
    </div>
  )
}

export default Filecard
