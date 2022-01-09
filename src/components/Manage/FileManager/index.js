import React, { useState } from 'react'
import { Box, Grid, Typography } from '@material-ui/core'
import { colors } from '../../../../styles/colors.module.css'
import DeleteIcon from '../../../../public/assets/icons/delete.svg'
import AddImageIcon from '../../../../public/assets/icons/addImage.svg'
import useStyles from '../../../../pages/manage/index.module.css'
import { useDispatch, useSelector } from 'react-redux'
import {
  deletePageFile,
  createPageFile
} from '../../../../redux/actions/Manage'
import UploadFilesModal from '../Upload'

const FileManager = ({ pid }) => {
  const classes = useStyles()
  const files = useSelector(state => state.manage.files)
  const dispatch = useDispatch()
  const [showModal, setShowModal] = useState(false)
  const [uploadFiles, setUploadFiles] = useState()
  const handleUploadFile = () => {
    uploadFiles.forEach(file => {
      const formdata = new FormData()
      formdata.append(`image`, file)
      formdata.append('xml_page_pk', pid)
      dispatch(createPageFile(formdata))
      setUploadFiles([])
      setShowModal(false)
    })
  }
  return (
    <Box display='flex' flexDirection='column'>
      <Box className={classes.gridItemContainer}>
        <Box display='flex' justifyContent='space-between' alignItems='center'>
          <Typography className={classes.gridItemHeading}>
            File Manager
          </Typography>
          <Box
            style={{ cursor: 'pointer' }}
            display='flex'
            onClick={() => {
              setShowModal(true)
            }}
          >
            <AddImageIcon />
            <Typography style={{ color: '#2B86E7', marginLeft: '5px' }}>
              Add asset
            </Typography>
          </Box>
        </Box>
        <Box
          className={`${classes.gridItemContent} ${classes.filemanagerContainer}`}
        >
          <Box style={{ width: '100%' }}>
            <Grid container spacing={1}>
              <Grid item xs={10}>
                <Typography style={{ color: colors.ns7, fontWeight: '500' }}>
                  File name
                </Typography>
              </Grid>
              <Grid item xs={2}></Grid>
            </Grid>
            {files.map(file => {
              const filename = file.label
              if (filename.length > 10) {
                filename = filename.substr(0, 15)
                filename += '...'
              }
              return (
                <Grid key={file.value} container spacing={1}>
                  <Grid item xs={10}>
                    <Typography style={{ color: colors.ns7 }}>
                      {filename}
                    </Typography>
                  </Grid>
                  <Grid item xs={2}>
                    <DeleteIcon
                      onClick={() => {
                        dispatch(deletePageFile(file, pid))
                      }}
                    />
                  </Grid>
                </Grid>
              )
            })}
          </Box>
        </Box>
      </Box>
      {showModal && (
        <UploadFilesModal
          isMultiple={false}
          files={uploadFiles}
          isUploading={false}
          setFiles={setUploadFiles}
          show={showModal}
          onHide={() => {
            setShowModal(false)
          }}
          handleUpload={handleUploadFile}
        />
      )}
    </Box>
  )
}
export default FileManager
