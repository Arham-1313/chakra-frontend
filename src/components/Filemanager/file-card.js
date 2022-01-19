import React, { Component } from 'react'
import { connect } from 'react-redux'
import { FileIcon } from 'react-file-icon'
import { deleteFile } from '../../../redux/actions/file/fileActions'
import { setActiveItems } from '../../../redux/actions/item/itemActions'

import { getFileExtension } from '../../utils/helperFunctions'
import { ITEM_TYPE, FILE_TYPES } from '../../constants'
class Filecard extends Component {
  handleSelect = e => {
    e.stopPropagation()
    const { file, activeItems, setActiveItems } = this.props
    if (e.ctrlKey) {
      const newActiveItems = activeItems.some(
        elem => elem.obj.id === file.id && elem.type === 'file'
      )
        ? activeItems.filter(elem => elem.obj.id !== file.id)
        : [...activeItems, { type: ITEM_TYPE.file, obj: file }]
      setActiveItems(newActiveItems)
    } else {
      setActiveItems([{ type: ITEM_TYPE.file, obj: file }])
    }
  }

  handleContextSelect = e => {
    const { file, activeItems, setActiveItems } = this.props
    const newActiveItems = activeItems.some(
      elem => elem.obj.id === file.id && elem.type === 'file'
    )
      ? activeItems
      : [{ type: ITEM_TYPE.file, obj: file }]
    setActiveItems(newActiveItems)
    e.detail = 'file-card'
  }

  render() {
    const {
      index,
      activeItems,
      file,
      viewingSharedItems,
      handleDoubleClick = () => {}
    } = this.props

    const extension = getFileExtension(file.file_name)
    const fileName =
      file.file_name.length > 12
        ? file.file_name.slice(0, 9) + '..'
        : file.file_name

    return (
      <div id={`grid-card-${index}`} className='file-card'>
        <div
          onClick={e => this.handleSelect(e)}
          onContextMenu={this.handleContextSelect}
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
}

const mapStateToProps = state => {
  return {
    activeItems: state.items.activeItems,
    currentFolder: state.folders.selectedFolder,
    viewingSharedItems: state.items.viewingSharedItems
  }
}

const mapDispatchToProps = dispatch => {
  return {
    setActiveItems: items => {
      dispatch(setActiveItems(items))
    },
    deleteFile: pk => {
      dispatch(deleteFile(pk))
    }
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(Filecard)
