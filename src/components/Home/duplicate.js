import React, { useState } from 'react'
import { useStyles } from './index.module.css'
import { useDispatch } from 'react-redux'
import CloseIcon from '@material-ui/icons/Close'
import {
  Box,
  Dialog,
  IconButton,
  FormControl,
  InputLabel,
  TextField,
  Snackbar
} from '@material-ui/core'
import DuplicateIcon from '../../../public/assets/icons/duplicate.svg'
import { fetchNode } from '../../../redux/actions/Home'
import { StyledButton } from '../../../styles/button.module.css'
import { duplicatePage } from '../../../redux/actions/Home'
import { useToast } from '../../hooks/toastProvider'

export default function DuplicatePageModal (props) {
  const titleId = React.useId()
  const classes = useStyles()
  const { generateToast } = useToast()

  const dispatch = useDispatch()
  const [duplicateNodeTitle, setDuplicateNodeTitle] = useState('')
  const [openDialog, setOpenDialog] = useState(false)

  const handleDuplicate = () => {
    if (duplicateNodeTitle !== '') {
      dispatch(
        duplicatePage(props.page.id, duplicateNodeTitle, res => {
          dispatch(fetchNode(props.page.parent_folder_id))
          setCreateState(res.status)
          setCreateMsg(res.data)
          setCreateLoading(false)
          showToast(res)
        })
      )
    }
    handleCloseDialog()
  }

  //   useEffect(() => {}, [props.page])
  const handleOpenDialog = () => {
    setOpenDialog(true)
  }

  const handleCloseDialog = () => {
    setOpenDialog(false)
  }

  const CREATE_SUCCESS = 201
  const [createLoading, setCreateLoading] = useState(false)
  const [createState, setCreateState] = useState(CREATE_SUCCESS)
  const [createMsg, setCreateMsg] = useState('')

  const showToast = res => {
    switch (res.status) {
      case CREATE_SUCCESS:
        generateToast('success', 'Page Duplicated successfully')
        break
      default:
        if (res.data.msg === '' || res.data.msg === undefined) {
          generateToast('error', 'Page Duplication failed')
        } else {
          generateToast('error', res.data.msg)
        }
        break
    }
  }

  return (
    <>
      <IconButton onClick={handleOpenDialog} style={{ padding: '0px' }}>
        <DuplicateIcon />
      </IconButton>
      <Dialog open={openDialog} onClose={handleCloseDialog} aria-labelledby={titleId}>
        <Box className={classes.addpageContainer}>
          <Box className={classes.addpageForm} display='flex'>
            <Box display='flex' className={classes.headingClosebutton}>
              <Box>
                <h2 id={titleId} className={classes.headingText}> Duplicate Page:</h2>
              </Box>
              <Box>
                <IconButton aria-label='delete' onClick={handleCloseDialog}>
                  <CloseIcon />
                </IconButton>
              </Box>
            </Box>
            <Box display='flex' className={classes.formFields}>
              <FormControl
                className={classes.textfieldControl}
                variant='outlined'
              >
                <InputLabel
                  shrink
                  htmlFor='textfield-input'
                  className={classes.textfieldLabel}
                >
                  Page Title (File Name):
                </InputLabel>
                <TextField
                  className={classes.textfieldInput}
                  margin='dense'
                  size='small'
                  value={duplicateNodeTitle}
                  variant='outlined'
                  onChange={e => setDuplicateNodeTitle(e.currentTarget.value)}
                />
              </FormControl>
            </Box>
            <StyledButton
              onClick={handleDuplicate}
              variant='contained'
              style={{ width: '12.5rem' }}
              disabled={createLoading}
            >
              Create Duplicate Page
            </StyledButton>
          </Box>
        </Box>
      </Dialog>
    </>
  )
}
