import {
    Box,
    Typography,
  } from '@material-ui/core'
  import React, { useEffect, useState } from 'react'
  import { useStyles } from './confman.module.css'
  import {
    fetchShorturls,
    approveShorturls,
    denyShorturls
  } from '../../../redux/actions/Confman/shorturlsManagement'
  import { useDispatch, useSelector } from 'react-redux'
  import {
    StyledButton,
    StyledButtonGroup
  } from '../../../styles/button.module.css'
  import { status } from 'nprogress'
  
  export default function ShorturlManagement() {
    const classes = useStyles()
    const dispatch = useDispatch()
    const shorturlsData = useSelector(state => state.confman.shorturlsData)
  
    useEffect(() => {
      dispatch(fetchShorturls(status => {}))
    }, [])
  
    const handleApprove = id => {
      dispatch(approveShorturls(id, status => {}))
    }
  
    const handleDeny = id => {
      dispatch(denyShorturls(id, status => {}))
    }
  
    return (
      <Box>
        <Typography className={classes.subdomain}>Short URL requests</Typography>
  
        <Box>
          <div>
            {shorturlsData.map(
              obj =>
                obj.approval_status == 'Pending' && (
                  <Box className={classes.request}>
                    <Box>
                      <span className={classes.requestUser}>
                        {obj.user_name}
                      </span>
                      <span>&nbsp;wants to add a URL as</span>
                      <span className={classes.requestDomain}>
                        &nbsp;{obj.shorturl}
                      </span>
                    </Box>
                    <StyledButtonGroup className={classes.button}>
                      <StyledButton
                        variant='outlined'
                        className={classes.outlinedButton}
                        onClick={() => handleDeny(obj.id)}
                      >
                        Deny
                      </StyledButton>
                      <StyledButton
                        variant='contained'
                        className={classes.containedButton}
                        onClick={() => handleApprove(obj.id)}
                      >
                        Allow
                      </StyledButton>
                    </StyledButtonGroup>
                  </Box>
                )
            )}
          </div>
        </Box>
      </Box>
    )
  }
  