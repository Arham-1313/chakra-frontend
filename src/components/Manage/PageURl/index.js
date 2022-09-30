/* eslint-disable @next/next/link-passhref */
import React, { useEffect, useState } from 'react'
import { Box, TextField, Typography, Snackbar, Grid } from '@material-ui/core'
import { useStyles } from '../index.module.css'
import { useDispatch, useSelector } from 'react-redux'
import ExitToAppIcon from '@material-ui/icons/ExitToApp';
import LiveHelpIcon from '@material-ui/icons/LiveHelp';
import { createShortURL, updateManagePageJson } from '../../../../redux/actions/Manage'
import { StyledButton } from '../../../../styles/button.module.css'
import { useToast } from '../../../hooks/toastProvider'
import Link from 'next/link'


const PageURL = ({ pid }) => {
  const classes = useStyles()
  const { generateToast } = useToast()
  const urls = [
    {
      "shorturls": "JmB]NLTQ\\a",
      "approved": true,
      "id": "1"
    },
  ];
  const pageJson = useSelector(state => state.manage.shorturls)
  const [data, setData] = useState('');
  const dispatch = useDispatch()

  useEffect(() => { }, [data])

  const handleChangeURL = e => {
    setData(e.target.value)
  }

  const UPDATE_SUCCESS = 200
  const DRAFT_NOT_FOUND = 404

  const [updateLoading, setUpdateLoading] = useState(false)
  const [updateState, setUpdateState] = useState(UPDATE_SUCCESS)

  const showToast = status => {
    switch (status) {
      case UPDATE_SUCCESS:
        generateToast('success', 'SHort URL created')
        break
      case DRAFT_NOT_FOUND:
        generateToast(
          'warning',
          'Please edit and save something to Update the page'
        )
        break
      default:
        generateToast('error', 'SHort URL creation failed')
        break
    }
  }

  const handleSubmit = () => {

    dispatch(
      createShortURL(pid, data, status => {
        setUpdateState(status)
        setUpdateLoading(false)
        showToast(status)
      })
    )
  }



  return (
    <Box
      display='flex'
      flexDirection='column'
      className={classes.gridItemContainer}
    >
      <Typography className={classes.gridItemHeading}>Page URLs</Typography>
      <Box
        display='flex'
        flexDirection='column'
        className={classes.gridItemContent}
      >
        <Typography className={classes.inputFieldTitle}>
          Place request for any short URL you want for the page:
        </Typography>
        <Box display={'flex'} fullWidth >
          <Box className={classes.inputFieldContainer} width={'80%'} display={'flex'} flexDirection={'row'} alignItems={'center'} >
            <TextField
              fullWidth
              id='outlined-basic'
              variant='outlined'
              size='medium'
              className={classes.inputField}
              onChange={handleChangeURL}
              value={data}

            />
          </Box>
          <Box >
            <StyledButton
              variant='contained'
              onClick={handleSubmit}
              disabled={updateLoading}
            >
              Add Short URL
            </StyledButton>
          </Box>
        </Box>
        <Box display={'flex'} flexDirection={'column'}>
          {urls.filter(ele => ele.approved).map(element => {
            return
            <Link href={element.shorturls}>
              <Grid container spacing={1} >
                <Grid item>
                  <ExitToAppIcon color='action' />
                </Grid>
                <Grid item>
                  <a target={'_blank'}>
                    <Typography className={classes.inputFieldTitle} display={'inline'}>
                      {element.shorturls}
                    </Typography>
                  </a>
                </Grid>
              </Grid>
            </Link>
            // return <><Typography className={classes.inputFieldTitle}>{element}</Typography></>
          })}
          {urls.filter(ele => !ele.approved).map(element => {
            return
            <Link href={element.shorturls}>
              <Grid container spacing={1} >
                <Grid item>
                  <LiveHelpIcon color='action' />
                </Grid>
                <Grid item>
                  <a target={'_blank'}>
                    <Typography className={classes.inputFieldTitle} display={'inline'}>
                      {element.shorturls}
                    </Typography>
                  </a>
                </Grid>
              </Grid>
            </Link>
            // return <><Typography className={classes.inputFieldTitle}>{element}</Typography></>
          })}
        </Box>
      </Box>
    </Box>
  )
}
export default PageURL
