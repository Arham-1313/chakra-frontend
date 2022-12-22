import {
  Box,
  Typography,
} from '@material-ui/core'
import React, { useEffect, useState } from 'react'
import { useStyles } from './confman.module.css'
import {
  fetchShorturls,
  approveShorturls,
  denyShorturls,
  fetchPageLink
} from '../../../redux/actions/Confman/shorturlsManagement'
import { useDispatch, useSelector } from 'react-redux'
import {
  StyledButton,
  StyledButtonGroup
} from '../../../styles/button.module.css'
import { status } from 'nprogress'
import { useToast } from '../../hooks/toastProvider'

export default function ShorturlManagement() {
  const classes = useStyles()
  const dispatch = useDispatch()
  const shorturlsData = useSelector(state => state.confman.shorturlsData)
  const { generateToast } = useToast()
  const [pageLinks, setPageLinks] = useState(false)
  const [activeRequests, setActiveRequests] = useState([])

  const SUCCESS = 200

  const showToast = res => {
    switch (res.status) {
      case SUCCESS:
        dispatch(fetchShorturls(status => { }))
        generateToast('success', 'Shorturl ' + res.data.status)
        break
      default:
        for (const key in res.data) {
          const errors = res.data[key]
          errors.forEach(err => generateToast('error', `${key}: ${err}`))
        }
        break
    }
  }

  useEffect(() => {
    dispatch(fetchShorturls(status => { 
      setPageLinks(!pageLinks)
    }))
  }, [])

  useEffect(() => {
    shorturlsData.map((obj, index) => {
      dispatch(fetchPageLink(index, obj.object_id))
    })
  }, [pageLinks])

  const handleApprove = id => {
    setActiveRequests(activeRequests => [...activeRequests, id])
    dispatch(approveShorturls(id, res => {
      showToast(res)
      setActiveRequests(activeRequests => {
        let newActiveRequests = [...activeRequests]
        const index = newActiveRequests.indexOf(id)
        if (index> -1) {
          newActiveRequests.splice(index, 1)
        }
        return newActiveRequests
      })
    }))
  }

  const handleDeny = id => {
    setActiveRequests(activeRequests => [...activeRequests, id])
    dispatch(denyShorturls(id, res => {
      showToast(res)
      setActiveRequests(activeRequests => {
        let newActiveRequests = [...activeRequests]
        const index = newActiveRequests.indexOf(id)
        if (index> -1) {
          newActiveRequests.splice(index, 1)
        }
        return newActiveRequests
      })
    }))
  }

  const openLink = link => {
    if(link) {
      window.open(link, '_blank')
    }
  }

  return (
    <Box>
      <Typography className={classes.subdomain}>Short URL requests</Typography>

      <Box>
        <div>
          {shorturlsData && shorturlsData.map(
            (obj, index) =>
              obj.approval_status == 'pen' && (
                <Box className={classes.request} key={index}>
                  <Box>
                    <span className={classes.requestUser}>
                      {obj.user_name}
                    </span>
                    <span>&nbsp;wants to add a URL as&nbsp;</span>
                    {obj.subdomains.map((subdomain, index) => {
                      return <span key={index} className={classes.requestDomain}>
                        https://{subdomain.sub_domain}/{obj.shorturl} &nbsp;
                      </span>;
                    })}
                    <span>for page:&nbsp;</span>
                    <span className={classes.requestDomain} onClick={() => openLink(obj.link)} style={{ cursor: 'pointer' }}>
                      {obj.link}
                    </span>
                  </Box>
                  <StyledButtonGroup className={classes.button}>
                    <StyledButton
                      variant='outlined'
                      disabled = {activeRequests.includes(obj.id)}
                      className={classes.outlinedButton}
                      onClick={() => handleDeny(obj.id)}
                    >
                      Deny
                    </StyledButton>
                    <StyledButton
                      variant='contained'
                      disabled = {activeRequests.includes(obj.id)}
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
