import React, { Component } from 'react'
import { connect } from 'react-redux'
import Filecard from './file-card'

import FolderCard from './folder-card'
import { setActiveItems } from '../../../redux/actions/item/itemActions'

import { ITEM_TYPE } from '../../constants'

import { handleDownload } from '../../utils/helperFunctions'

class GridView extends Component {
  constructor(props) {
    super(props)
    this.folderRef = React.createRef()
    this.fileRef = React.createRef()
    this.state = {
      showFileEditModal: false,
      showDeleteModal: false,
      showFolderFormModal: false
    }
  }

  handleReset = e => {
    if (
      e.target === this.folderRef.current ||
      e.target === this.fileRef.current
    ) {
      this.props.setActiveItems([])
    }
  }

  handleFileDoubleClick = file => {
    const { setActiveItems } = this.props
    setActiveItems([{ type: ITEM_TYPE.file, obj: file }])
    handleDownload()
  }

  render() {
    const { folders, files } = this.props

    return (
      <div>
        <div
          className='view-parent'
          ref={this.folderRef}
          onClick={this.handleReset}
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
        </div>
        {folders.length === 0 || files.length === 0 ? '' : <hr />}
        <div
          className='view-parent'
          ref={this.fileRef}
          onClick={this.handleReset}
        >
          {files &&
            files
              .sort(
                ({ id: previousID }, { id: currentID }) =>
                  previousID - currentID
              )
              .map((file, index) => (
                <Filecard
                  key={index}
                  index={index}
                  file={file}
                  handleDoubleClick={this.handleFileDoubleClick}
                />
              ))}
        </div>
      </div>
    )
  }
}

const mapStateToProps = state => {
  return {
    folders: state.folders.Folders,
    currentFolder: state.folders.selectedFolder,
    activeItems: state.items.activeItems,
    showPublicSharedItems: state.items.showPublicSharedItems,
    files: state.files.Files
  }
}

const mapDispatchToProps = dispatch => {
  return {
    setActiveItems: items => dispatch(setActiveItems(items))
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(GridView)
