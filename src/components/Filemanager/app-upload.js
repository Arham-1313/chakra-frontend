import React, { Component } from 'react'
import { connect } from 'react-redux'
import { Dropdown } from 'semantic-ui-react'
import { uploadFile } from '../redux/actions/file/fileActions'
import { getFolder } from '../redux/actions/folder/folderActions'
import { checkFilesIfAlreadyExists } from '../helpers/helperfunctions'
import UploadFilesModal from './uploadFileModal'
import toast from 'react-hot-toast'
class AppUpload extends Component {
  constructor(props) {
    super(props)
    this.state = {
      showModal: false,
      files: []
    }
  }
  fileInputRef = React.createRef()

  handleSubmit = e => {
    e.preventDefault()
    let { files } = this.state
    const { uploadFile, currentFolder } = this.props
    if (!checkFilesIfAlreadyExists(files, currentFolder.files, true)) {
      if (files.length) {
        const mango = files.map(file => {
          const formdata = new FormData()
          formdata.append(`upload`, file)
          formdata.append('file_name', file.name)
          formdata.append('folder', parseInt(currentFolder.id))
          formdata.append('unique_id', file.unique_id)
          return formdata
        })
        uploadFile(mango, this.handleSuccess)
      }
    } else {
      toast.error('A file already exists with that name')
    }
  }

  handleSuccess = () => {
    const id = this.props.currentFolder.id
    this.props.getFolder(id)
    this.setState({ files: [], showModal: false })
  }

  render() {
    const { showModal, files } = this.state
    const { uploadFilePending } = this.props
    return (
      <React.Fragment>
        <Dropdown.Item
          onClick={() => {
            this.setState({ showModal: true })
          }}
          icon='upload'
          text='Upload files'
        />
        {showModal && (
          <UploadFilesModal
            isMultiple={true}
            files={files}
            isUploading={uploadFilePending}
            setFiles={files => {
              this.setState({ files: files })
            }}
            show={showModal}
            onHide={() => {
              this.setState({ showModal: false })
            }}
            handleUpload={e => {
              this.handleSubmit(e)
            }}
          />
        )}
      </React.Fragment>
    )
  }
}

const mapStateToProps = state => {
  return {
    uploadFilePending: state.files.uploadFilePending,
    currentFolder: state.folders.selectedFolder
  }
}

const mapDispatchToProps = dispatch => {
  return {
    getFolder: id => {
      return dispatch(getFolder(id))
    },
    uploadFile: (data, callback) => {
      return dispatch(uploadFile(data, callback))
    }
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(AppUpload)
