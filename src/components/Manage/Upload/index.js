/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle
} from '@material-ui/core'
import CloudUploadIcon from '@material-ui/icons/CloudUpload'
import React, { useEffect, useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'

function UploadFilesModal (props) {
  const {
    files = [],
    setFiles = () => {},
    isMultiple = false,
    acceptedFiles,
    handleUpload,
    show,
    onHide,
    label = 'Click or drag files to upload'
  } = props
  const [tempFiles, setTempFiles] = useState([])
  useEffect(() => {
    return () => {
      setFiles([])
    }
  }, [])

  useEffect(() => {
    setFiles(tempFiles)
  }, [tempFiles])

  const onDrop = useCallback(acceptedFiles => {
    setTempFiles(
      acceptedFiles.map(file => {
        return Object.assign(file, {
          preview: URL.createObjectURL(file)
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
    <Dialog
      open={show}
      onClose={onHide}
      aria-labelledby='alert-dialog-title'
      aria-describedby='alert-dialog-description'
      width='md'
      fullWidth
    >
      <DialogTitle id='alert-dialog-title'>{'Upload File'}</DialogTitle>
      <DialogContent style={{ cursor: 'pointer' }}>
        <DialogContentText id='alert-dialog-description'>
          <div
            {...getRootProps()}
            className='dropzone'
            style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}
          >
            <input {...getInputProps()} />
            <CloudUploadIcon color='grey' />
            {label}
          </div>
          <div>
            {files.map((file, key) => (
              <div key={key}>{file.name}</div>
            ))}
          </div>
        </DialogContentText>
        {files && files.length > 0 && (
          <DialogActions>
            <Button autoFocus onClick={handleUpload}>
              Upload
            </Button>
          </DialogActions>
        )}
      </DialogContent>
    </Dialog>
  )
}

export default UploadFilesModal
