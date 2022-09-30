import React, { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import TextField from '@material-ui/core/TextField'
import { Autocomplete } from '@material-ui/lab'

import InputLabel from '@material-ui/core/InputLabel'
import FormControl from '@material-ui/core/FormControl'
import CloseIcon from '@material-ui/icons/Close'
import Box from '@material-ui/core/Box'
import useStyles from './index.css'
import IconButton from '@material-ui/core/IconButton'
import Dialog from '@material-ui/core/Dialog'
import { StyledButton } from '../../../../styles/button.module.css'
import { useDispatch } from 'react-redux'
import { createPage, getTemplates } from '../../../../redux/actions/Home'
import { apiClient } from '../../../utils/apiClient'
import { useToast } from '../../../hooks/toastProvider'
import NodeSearch from '../../common/NodeSearch'
import { StyledTypographyIndigo } from "../../../../styles/typography.module.css"
import { getSubdomainAvailability, getSubDomain} from '../../../../redux/actions/Manage'

export default function SubDomainRequestModal() {
  const styles = useStyles()
  const { generateToast } = useToast()

  const [subDomainURl, setsubDomainURl] = useState('')
  const [subDomainID, setsubDomainID] = useState()
  const folder = useSelector(state => state.folders.Folders);
  const [curFolder,setcurFolder] = useState('');
  const [already, setalready] = useState(false)
  
  const [open, setOpen] = useState(false)
  const CREATE_SUCCESS = 201

  const [createLoading, setCreateLoading] = useState(false)
  const [createState, setCreateState] = useState(CREATE_SUCCESS)
  const [createMsg, setCreateMsg] = useState('')

  const dispatch = useDispatch()

  const handleChangeSubdomainURL = event => {
    setsubDomainURl(event.target.value)
  }
  const handleChangeParentNode = (event, value) => {
    console.log("shbshshb")
    if (value && value.id) {
      setcurFolder(value.id);
      dispatch(getSubdomainAvailability(value.id), res =>{
        setalready(res.data.already)
        if(res.data.already){
          dispatch(getSubDomain(value.id), response => {
            setsubDomainID(response.data.id)
            setsubDomainURl(response.data.subDomainURl)
          })
        }
      })
    } else {
      setcurFolder('');
    }
  }
  const handleClose = () => {
    setOpen(false)
    setsubDomainURl('')
  }

  const showToast = res => {
    switch (res.status) {
      case CREATE_SUCCESS:
        generateToast('success', 'Created ' + ' successfully')
        break
      default:
        if (res.data.msg === '' || res.data.msg === undefined) {
          generateToast('error', 'Create ' + ' failed')
        } else {
          generateToast('error', res.data.msg)
        }
        break
    }
  }

  const handleSubmit = () => {
    const data = {
      url: subDomainURl,
      folder_pk: folder,
    }
    dispatch(
      createEditSubdomain(already,data, res => {
        setOpen(false)
        setCreateState(res.status)
        setCreateMsg(res.data)
        setCreateLoading(false)
        showToast(res)
        setsubDomainURl('');
      })
    )
  }
  const handleClickOpen = () => {
    setOpen(true)
  }

  return (
    <Box>
      <StyledButton
            id='basic-button'
            onClick={handleClickOpen} 
            variant='outlined'
          >  
          <StyledTypographyIndigo>Request/Edit SubDomain</StyledTypographyIndigo>
      </StyledButton>
      <Dialog open={open} onClose={handleClose} fullScreen>
        <Box className={styles.addpageContainer}>
          <Box className={styles.addpageForm} display='flex'>
            <Box display='flex' className={styles.headingClosebutton}>
              <Box>
                <p className={styles.headingText}> Request for Sub-Domain:</p>
              </Box>
              <Box>
                <IconButton aria-label='delete' onClick={handleClose}>
                  <CloseIcon />
                </IconButton>
              </Box>
            </Box>
            <Box display='flex' className={styles.formFields}>

              <FormControl
                className={styles.textfieldControl}
                size='medium'
                variant='outlined'
                required
              >
                {folder && folder.length > 0 && (
                  <Autocomplete
                    className={styles.textfieldInput}
                    options={folder}
                    getOptionLabel={option => option.folder_name}
                    renderInput={params => (
                      <TextField
                        className={styles.textfieldInput}
                        margin='dense'
                        size='medium'
                        {...params}
                        label='Folder'
                        variant='outlined'
                      />
                    )}
                    onChange={handleChangeParentNode}
                  />
                )}
              </FormControl>
              <FormControl
                className={styles.textfieldControl}
                variant='outlined'
                required
              >
                <InputLabel
                  shrink
                  htmlFor='textfield-input'
                  className={styles.textfieldLabel}
                >
                  Sub-Domain URL
                </InputLabel>
                <TextField
                  className={styles.textfieldInput}
                  margin='dense'
                  size='small'
                  value={subDomainURl}
                  variant='outlined'
                  onChange={handleChangeSubdomainURL}
                />
              </FormControl>
            </Box>
            <StyledButton
              onClick={handleSubmit}
              variant='contained'
              style={{ width: '12.5rem' }}
              disabled={
                subDomainURl === '' ||
                curFolder === '' ||
                createLoading === true
              }
            >
              Submit 
            </StyledButton>
          </Box>
        </Box>
      </Dialog>
    </Box>
  )
}
