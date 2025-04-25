/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import {
  Dialog,
  DialogActions,
  DialogContent,
  Box,
  FormControlLabel,
  Checkbox,
} from '@material-ui/core'
import React, { useEffect, useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import UploadIcon from '../../../../public/assets/icons/upload.svg'
import { StyledButton } from '../../../../styles/button.module.css'
import useStyles from './upload.module.css'
import AttachFileIcon from '@material-ui/icons/AttachFile'
import { StyledTypographyDark } from '../../../../styles/typography.module.css'
import CloseIcon from '@material-ui/icons/Close'
import IconButton from '@material-ui/core/IconButton'
import { colors } from '../../../../styles/colors.module.css'
import { getFileExtension } from '../../../utils/helperFunctions'

function UploadFilesModal({
  files = [],
  setFiles = () => {},
  isMultiple = false,
  acceptedFiles,
  handleUpload,
  show,
  onHide,
  label = 'Click or drag files to upload',
  showUnZippingOption = false,
  isUnzip = false,
  setIsUnzip = () => {},
  loading = false
}) {
  const styles = useStyles()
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
    const newFiles = acceptedFiles.map(file =>
      Object.assign(file, {
        preview: URL.createObjectURL(file),
      })
    )
  
    setTempFiles(prev => [...prev, ...newFiles])
  }, [])

  const { getRootProps, getInputProps } = useDropzone({
    accept: acceptedFiles,
    multiple: isMultiple,
    onDrop,
  })
  return (
    <Dialog
      open={show}
      onClose={!loading ? onHide : undefined}
      aria-labelledby='alert-dialog-title'
      aria-describedby='alert-dialog-description'
      BackdropProps={{ style: { backgroundColor: colors.bgColormodal } }}
      PaperProps={{ style: { borderRadius: '0.5rem' } }}
    >
      <Box className={styles.container}>
        <Box id='alert-dialog-title' className={styles.headingClosebutton}>
          <StyledTypographyDark style={{ fontSize: '1.125rem' }}>
            Add Asset
          </StyledTypographyDark>
          <IconButton aria-label='delete' disabled={loading} onClick={onHide}>
            <CloseIcon />
          </IconButton>
        </Box>
        <DialogContent className={styles.dialogcontext}>
          <Box
            id='alert-dialog-description'
            className={styles.dialogcontexttext}
          >
            <Box
              {...getRootProps()}
              className={styles.dropzone}
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                gap: '1rem',
              }}
            >
              <input {...getInputProps()} />
              <UploadIcon />
              {label}
            </Box>
            <Box className={styles.uploaded}>
              {files.map((file, index) => (
                <Box
                  key={index}
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '0.5rem',
                  }}
                >
                  <AttachFileIcon />
                  <Box key={index}>{file.name}</Box>
                </Box>
              ))}
            </Box>
          </Box>
          {showUnZippingOption &&
            files &&
            files.length > 0 &&
            files.some(file => getFileExtension(file.path) === 'zip') && (
              <FormControlLabel
                control={
                  <Checkbox
                    checked={isUnzip}
                    onChange={(e, f) => {
                      setIsUnzip(f)
                    }}
                  />
                }
                label='Want to unzip?'
              />
            )}
          {files && files.length > 0 && (
            <DialogActions
              style={{ display: 'flex', justifyContent: 'center' }}
            >
              <StyledButton
                loading={loading}
                disabled={loading}
                variant='contained'
                onClick={handleUpload}
                style={{ width: '10rem' }}
              >
                Upload
              </StyledButton>
            </DialogActions>
          )}
        </DialogContent>
      </Box>
    </Dialog>
  )
}

export default UploadFilesModal
