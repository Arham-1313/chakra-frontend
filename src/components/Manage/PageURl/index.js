/* eslint-disable @next/next/link-passhref */
import React, { useEffect, useState } from 'react'
import { Box, TextField, Typography, Snackbar, Grid, InputLabel } from '@material-ui/core'
import { useStyles } from '../index.module.css'
import { useDispatch, useSelector } from 'react-redux'
import ExitToAppIcon from '@material-ui/icons/ExitToApp';
import LiveHelpIcon from '@material-ui/icons/LiveHelp';
import { StyledButton } from '../../../../styles/button.module.css'
import { useToast } from '../../../hooks/toastProvider'
import Link from 'next/link'
import { Dialog } from '@material-ui/core'
import FormControl from '@material-ui/core/FormControl'
import { Autocomplete } from '@material-ui/lab'

import IconButton from '@material-ui/core/IconButton'
import CloseIcon from '@material-ui/icons/Close'
import { confmanPageValidSubdomains } from '../../../../urls';
import { apiClient } from '../../../utils/apiClient';
import { createShortURL } from '../../../../redux/actions/Manage';

const DEFAULT_URL_TYPE = 'fsu';
const SHORTURL_CREATE_SUCCESS = 201
const APPROVAL_STATUS = 'app'

const PageURL = ({ pid }) => {
  const classes = useStyles()
  const { generateToast } = useToast()
  const urls = useSelector(state => state.manage.shorturls)
  const [shorturl, setShorturl] = useState('');
  const [open, setOpen] = useState(false);
  const [subdomains, setSubdomains] = useState([]);
  const [pageDomains, setPageDomains] = useState([]);
  const [saving, setSaving] = useState(false);
  const dispatch = useDispatch()

  useEffect(() => {
    apiClient.get(confmanPageValidSubdomains(pid)).then(res => {
      setSubdomains(res.data.subdomains);
    }).catch(({ response }) => { console.log(response.data) })
  }, [pid]);

  useEffect(() => {
    if (saving === false) return;
    const data = {
      object_id: pid,
      shorturl: shorturl,
      subdomains: pageDomains.map(val => val.id),
      url_type: DEFAULT_URL_TYPE,
    }
    dispatch(
      createShortURL(data, res => {
        showToast(res)
      })
    )
  }, [saving])

  const handleChangeURL = e => {
    setShorturl(e.target.value)
  }


  const showToast = (res) => {
    switch (res.status) {
      case SHORTURL_CREATE_SUCCESS:
        generateToast('success', 'Short Url Request initiated')
        break
      default:
        for (const key in res.data) {
          const errors = res.data[key]
          errors.forEach(err => generateToast('error', `${key}: ${err}`))
        }
        break
    }
  }
  const handleChangeSubdomain = (event, value) => {
    setPageDomains(value);
  }
  const handleSubmit = (finalSubmit) => {
    setOpen(true);
    setSaving(false);
    if (finalSubmit !== true) return;
    setSaving(true);
    setOpen(false);
  }

  const handleClose = () => {
    setOpen(false);
  }


  return (
    <Box
      display='flex'
      flexDirection='column'
      className={classes.gridItemContainer}
    >
      <Box
        display={'flex'}
        flexDirection={'row'}
        justifyContent={'space-between'}
        alignItems={'center'}
      >
        <Typography className={classes.gridItemHeading}>Page URLs</Typography>
        <Box>
          <StyledButton
            sizeSmall
            variant='contained'
            onClick={handleSubmit}
          >
            Add New Short URL
          </StyledButton>
        </Box>
      </Box>
      <Box
        display='flex'
        flexDirection='column'
        className={classes.gridItemContent}
      >
        <Box display={'flex'} fullWidth >
          <Dialog open={open} onClose={handleClose} fullScreen>
            <Box className={classes.addpageContainer}>
              <Box className={classes.addpageForm}>
                <Box display='flex' className={classes.headingClosebutton}>
                  <Box>
                    <p className={classes.headingText}> Choose Subdomains for this Shorturl</p>
                    <p className={classes.subHeadingText}>Place request for a short URL for this page: eg: <strong> ~/dept_name/faculty_name</strong></p>
                  </Box>
                  <Box>
                    <IconButton aria-label='delete' onClick={handleClose}>
                      <CloseIcon />
                    </IconButton>
                  </Box>
                </Box>
                <Box display='flex' className={classes.formFields}>
                  <FormControl
                    className={classes.textfieldControl}
                    size='medium'
                    variant='outlined'
                    required
                  >
                    {subdomains && subdomains.length > 0 && (
                      <Autocomplete
                        multiple
                        className={classes.textfieldInput}
                        options={subdomains}
                        getOptionLabel={option => option.sub_domain}
                        renderInput={params => (
                          <TextField
                            className={classes.textfieldInput}
                            margin='dense'
                            size='medium'
                            {...params}
                            label='Subdomains'
                            variant='outlined'
                          />
                        )}
                        value={pageDomains}
                        onChange={handleChangeSubdomain}
                      />
                    )}
                  </FormControl>
                  <FormControl
                    className={classes.textfieldControl}
                    variant='outlined'
                    required
                  >
                    <InputLabel
                      shrink
                      htmlFor='textfield-input'
                      className={classes.textfieldLabel}
                    >
                      Page Short Url
                    </InputLabel>
                    <TextField
                      className={classes.textfieldInput}
                      margin='dense'
                      size='small'
                      variant='outlined'
                      onChange={handleChangeURL}
                      value={shorturl}
                    />
                  </FormControl>
                </Box>
                <StyledButton
                  onClick={() => { handleSubmit(true) }}
                  variant='contained'
                  style={{ width: '12.5rem' }}
                  disabled={
                    shorturl === ''
                  }
                >
                  Submit
                </StyledButton>
              </Box>
            </Box>
          </Dialog>
        </Box>
        <Box display={'flex'} flexDirection={'column'}>
          {urls.map((element) => {
            return (
              <Link href={element.url} key={element.id}>
                <Grid container spacing={1} >
                  <Grid item>
                    {element.approval_status === APPROVAL_STATUS ? <ExitToAppIcon color='action' /> : <LiveHelpIcon color='action' />}
                  </Grid>
                  <Grid item>
                    <a target={'_blank'}>
                      <Typography className={classes.inputFieldTitle} display={'inline'}>
                        {element.url}
                      </Typography>
                    </a>
                  </Grid>
                </Grid>
              </Link>
            );
          })}
        </Box>
      </Box>
    </Box >
  )
}
export default PageURL
