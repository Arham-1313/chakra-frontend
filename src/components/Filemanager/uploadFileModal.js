/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import {
  Box,
  Card,
  CardContent,
  Dialog,
  DialogContent,
  Grid,
  LinearProgress,
  Alert
} from '@material-ui/core'
import CloudIcon from '@material-ui/icons/Cloud'
import RemoveCircleOutlineIcon from '@material-ui/icons/RemoveCircleOutline'
import React, { useEffect, useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { FileIcon } from 'react-file-icon'
import { useSelector } from 'react-redux'
import { StyledButton } from '../../../styles/button.module.css'
import { fileUploadingStatus, FILE_TYPES } from '../../constants'
import { createId } from '../../utils/helperFunctions'

const MyDropzone = props => {
  const {
    files = [],
    setFiles = () => {},
    isMultiple = false,
    acceptedFiles,
    handleUpload,
    isUploading,
    label,
    uploadingFileData
  } = props
  const [tempFiles, setTempFiles] = useState([])
  useEffect(() => {
    return () => {
      setFiles([])
    }
  }, [])

  useEffect(() => {
    const newArr = [...files, ...tempFiles]
    setFiles(newArr)
  }, [tempFiles])

  const fileNames = files.map(file => {
    const extension = file.name.split('.').pop()
    return (
      <Card key={file.unique_id} fluid>
        <CardContent className='card-content'>
          <Grid container verticalAlign='middle' className='card-row'>
            <Grid item width='4'>
              <div style={{ height: '3rem', width: '2.5rem' }}>
                <FileIcon {...FILE_TYPES[extension]} extension={extension} />
              </div>
            </Grid>
            <Grid item width='9'>
              <Box>
                {file.name}
                {uploadingFileData[file.unique_id] !== undefined &&
                uploadingFileData[file.unique_id].status ===
                  fileUploadingStatus.STARTED ? (
                  <LinearProgress
                    label={`${uploadingFileData[file.unique_id].progress}%`}
                    value={uploadingFileData[file.unique_id].progress}
                    size='tiny'
                    color='blue'
                  />
                ) : uploadingFileData[file.unique_id] !== undefined &&
                  uploadingFileData[file.unique_id].status ===
                    fileUploadingStatus.NOT_STARTED ? (
                  <div>
                    <em>In Queue...</em>
                  </div>
                ) : uploadingFileData[file.unique_id] !== undefined &&
                  uploadingFileData[file.unique_id].status ===
                    fileUploadingStatus.ERROR_OCCURED ? (
                  <Alert severity='error'>{'Error in Uploading File'}</Alert>
                ) : null}
              </Box>
            </Grid>
          </Grid>

          {!isUploading && (
            <RemoveCircleOutlineIcon
              disabled={isUploading}
              onClick={() => {
                if (!isUploading) {
                  const index = files.indexOf(file)
                  const newFiles = files.slice(0)
                  newFiles.splice(index, 1)
                  URL.revokeObjectURL(file.preview)
                  setFiles(newFiles)
                }
              }}
            />
          )}
        </CardContent>
      </Card>
    )
  })

  const onDrop = useCallback(acceptedFiles => {
    setTempFiles(
      acceptedFiles.map(file => {
        return Object.assign(file, {
          preview: URL.createObjectURL(file),
          unique_id: createId()
        })
      })
    )
  }, [])

  const { getRootProps, getInputProps } = useDropzone({
    accept: acceptedFiles,
    multiple: isMultiple,
    onDrop
  })

  return (
    <DialogContent>
      {!isUploading && (
        <Box>
          <div {...getRootProps()} className='dropzone'>
            <input {...getInputProps()} />
            <CloudIcon name='cloud upload' color='grey' />
            {label}
          </div>
        </Box>
      )}
      <Box>
        <div
          style={{ overflowY: 'auto', overflowX: 'hidden', maxHeight: '50vh' }}
        >
          <div className='thumb-container'>
            <div div style={{ width: '100%' }}>
              {fileNames}
            </div>
          </div>
        </div>
        {files.length > 0 && (
          <div>
            <StyledButton
              loading={isUploading}
              disabled={isUploading}
              onClick={handleUpload}
              label='Upload'
              icon='upload'
              primary
            >
              upload
            </StyledButton>
          </div>
        )}
      </Box>
    </DialogContent>
  )
}

const UploadFilesModal = props => {
  const uploadingFileData = useSelector(state => state.files.uploadingFileData)

  const {
    show,
    onHide,
    label = 'Click or drag files to upload',
    ...restProps
  } = props

  return (
    <Dialog
      open={show}
      centered
      onClose={() => {
        if (!props.isUploading) {
          onHide()
        }
      }}
      closeIcon={!props.isUploading}
    >
      <MyDropzone
        label={label}
        {...restProps}
        uploadingFileData={uploadingFileData}
      />
    </Dialog>
  )
}
export default UploadFilesModal
