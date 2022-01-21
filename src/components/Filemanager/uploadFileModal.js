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
    const newArr = [...tempFiles]
    setFiles(newArr)
  }, [tempFiles])

  const fileNames = files.map(file => {
    const extension = file.name.split('.').pop()
    return (
      <Card key={file.unique_id}>
        <CardContent>
          <Grid container alignItems='center'>
            <Grid item xs={11}>
              <div style={{ height: '3rem', width: '2.5rem' }}>
                <FileIcon {...FILE_TYPES[extension]} extension={extension} />
              </div>
              <Box>
                {file.name}
                {uploadingFileData[file.unique_id] !== undefined &&
                uploadingFileData[file.unique_id].status ===
                  fileUploadingStatus.STARTED ? (
                  <LinearProgress
                    label={`${uploadingFileData[file.unique_id].progress}%`}
                    value={uploadingFileData[file.unique_id].progress}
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
            <Grid item xs={1}>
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
            </Grid>
          </Grid>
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
          <div
            {...getRootProps()}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <input {...getInputProps()} />
            <CloudIcon />
            {label}
          </div>
        </Box>
      )}
      <Box>
        <div
          style={{ overflowY: 'auto', overflowX: 'hidden', maxHeight: '50vh' }}
        >
          <div className='thumb-container'>
            <div>{fileNames}</div>
          </div>
        </div>
        {files.length > 0 && (
          <div>
            <StyledButton disabled={isUploading} onClick={handleUpload}>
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
      fullWidth
      maxWidth='sm'
      onClose={() => {
        if (!props.isUploading) {
          onHide()
        }
      }}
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
