import React, { useEffect, useState } from 'react'
import { Box, TextField, Typography, FormControlLabel, Switch } from '@material-ui/core'
import { useStyles } from '../index.module.css'
import { useDispatch, useSelector } from 'react-redux'
import { apiClient } from '../../../utils/apiClient'
import { getFooterByPageAPIUrl, getAllFootersAPIUrl } from '../../../../urls'
import { StyledButton } from '../../../../styles/button.module.css'
import { useToast } from '../../../hooks/toastProvider'
import { createFooter, updateFooter, deleteFooter } from '../../../../redux/actions/Footer'

const PHONE_REGEX = /^[+\d(][\d\s\-().]{6,19}$/
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const validatePhone = (value) => {
  if (!value) return null
  return PHONE_REGEX.test(value) ? null : 'Enter a valid phone number'
}

const validateEmail = (value) => {
  if (!value) return null
  return EMAIL_REGEX.test(value) ? null : 'Enter a valid email address'
}

const PageFooter = ({ pid }) => {
  const classes = useStyles()
  const { generateToast } = useToast()
  const dispatch = useDispatch()
  const pageInfo = useSelector(state => state.common.pageInfo)

  const [useCustomFooter, setUseCustomFooter] = useState(false)
  const [footerData, setFooterData] = useState({
    contact_name: '',
    contact_phone: '',
    contact_email: ''
  })
  const [fieldErrors, setFieldErrors] = useState({
    contact_phone: null,
    contact_email: null
  })
  const [touched, setTouched] = useState({
    contact_phone: false,
    contact_email: false
  })
  const [dirty, setDirty] = useState({
    contact_phone: false,
    contact_email: false
  })
  const [existingFooterId, setExistingFooterId] = useState(null)
  const [folderId, setFolderId] = useState(null)
  const [loading, setLoading] = useState(false)

  const hasErrors = (dirty.contact_phone && fieldErrors.contact_phone !== null) ||
    (dirty.contact_email && fieldErrors.contact_email !== null)

  // Update folderId when pageInfo changes
  useEffect(() => {
    if (pageInfo && pageInfo.folder !== undefined && pageInfo.folder !== null) {
      setFolderId(pageInfo.folder)
    }
  }, [pageInfo])

  // Fetch footer config for the page
  useEffect(() => {
    if (!pid) return

    // Fetch footer config by page
    apiClient.get(getFooterByPageAPIUrl(pid))
      .then(res => {
        if (res.data && res.data.is_custom) {
          // Custom footer exists
          setUseCustomFooter(true)
          setFooterData({
            contact_name: res.data.contact_name || '',
            contact_phone: res.data.contact_phone || '',
            contact_email: res.data.contact_email || ''
          })
        } else {
          // Default footer
          setUseCustomFooter(false)
          setFooterData({
            contact_name: '',
            contact_phone: '',
            contact_email: ''
          })
        }
      })
      .catch(err => {
        // If footer doesn't exist, use default
        setUseCustomFooter(false)
      })
  }, [pid])

  // Fetch existing footer ID when folderId is available
  useEffect(() => {
    if (folderId && useCustomFooter) {
      fetchExistingFooterId(folderId)
    }
  }, [folderId, useCustomFooter])

  const fetchExistingFooterId = async (folderId) => {
    try {
      const res = await apiClient.get(getAllFootersAPIUrl())
      if (res.data && res.data.length > 0) {
        const footerForFolder = res.data.find(f => f.folder === folderId)
        if (footerForFolder) {
          setExistingFooterId(footerForFolder.id)
        } else {
          setExistingFooterId(null)
        }
      } else {
        setExistingFooterId(null)
      }
    } catch (err) {
      // Footer doesn't exist for this folder yet
      setExistingFooterId(null)
    }
  }

  const handleToggleChange = (e) => {
    const checked = e.target.checked
    setUseCustomFooter(checked)

    if (!checked) {
      // If switching to default, delete the footer if it exists
      if (existingFooterId && folderId) {
        handleDeleteFooter()
      }
      // Reset form
      setFooterData({
        contact_name: '',
        contact_phone: '',
        contact_email: ''
      })
      setFieldErrors({ contact_phone: null, contact_email: null })
      setTouched({ contact_phone: false, contact_email: false })
      setDirty({ contact_phone: false, contact_email: false })
    }
  }

  const handleChange = (name) => (e) => {
    const value = e.target.value
    setFooterData(prev => ({ ...prev, [name]: value }))
    setDirty(prev => ({ ...prev, [name]: true }))
    if (name === 'contact_phone') {
      setFieldErrors(prev => ({ ...prev, contact_phone: validatePhone(value) }))
    } else if (name === 'contact_email') {
      setFieldErrors(prev => ({ ...prev, contact_email: validateEmail(value) }))
    }
  }

  const handleBlur = (name) => () => {
    setTouched(prev => ({ ...prev, [name]: true }))
    if (name === 'contact_phone') {
      setFieldErrors(prev => ({ ...prev, contact_phone: validatePhone(footerData.contact_phone) }))
    } else if (name === 'contact_email') {
      setFieldErrors(prev => ({ ...prev, contact_email: validateEmail(footerData.contact_email) }))
    }
  }

  const handleDeleteFooter = () => {
    if (!existingFooterId) return

    setLoading(true)
    dispatch(
      deleteFooter(existingFooterId, status => {
        setLoading(false)
        if (status === 200) {
          generateToast('success', 'Footer reset to default successfully')
          setExistingFooterId(null)
          setUseCustomFooter(false)
          setFooterData({
            contact_name: '',
            contact_phone: '',
            contact_email: ''
          })
        } else {
          generateToast('error', 'Failed to reset footer')
        }
      })
    )
  }

  const handleSubmit = () => {
    if (!folderId) {
      generateToast('error', 'Folder ID not available')
      return
    }

    if (!useCustomFooter) {
      generateToast('warning', 'Enable custom footer to save details')
      return
    }

    const phoneError = dirty.contact_phone ? validatePhone(footerData.contact_phone) : null
    const emailError = dirty.contact_email ? validateEmail(footerData.contact_email) : null
    setFieldErrors({ contact_phone: phoneError, contact_email: emailError })
    setTouched(prev => ({
      contact_phone: prev.contact_phone || dirty.contact_phone,
      contact_email: prev.contact_email || dirty.contact_email
    }))
    if (phoneError || emailError) return

    setLoading(true)
    const payload = {
      folder: folderId,
      contact_name: footerData.contact_name || null,
      contact_phone: footerData.contact_phone || null,
      contact_email: footerData.contact_email || null
    }

    if (existingFooterId) {
      // Update existing footer
      dispatch(
        updateFooter(existingFooterId, payload, status => {
          setLoading(false)
          if (status === 200) {
            generateToast('success', 'Footer updated successfully')
          } else {
            generateToast('error', 'Failed to update footer')
          }
        })
      )
    } else {
      // Create new footer
      dispatch(
        createFooter(payload, status => {
          setLoading(false)
          if (status === 201 || status === 200) {
            generateToast('success', 'Footer created successfully')
            // Fetch the created footer ID
            if (folderId) {
              fetchExistingFooterId(folderId)
            }
          } else {
            generateToast('error', 'Failed to create footer')
          }
        })
      )
    }
  }

  return (
    <Box
      display='flex'
      flexDirection='column'
      className={classes.gridItemContainer}
    >
      <Typography className={classes.gridItemHeading}>Page Footer</Typography>
      <Box
        display='flex'
        flexDirection='column'
        className={classes.gridItemContent}
      >
        <Box className={classes.inputFieldContainer}>
          <FormControlLabel
            control={
              <Switch
                checked={useCustomFooter}
                onChange={handleToggleChange}
                color='primary'
              />
            }
            label={
              <Typography className={classes.inputFieldTitle}>
                Use custom footer
              </Typography>
            }
          />
        </Box>

        {useCustomFooter && (
          <>
            {/* Contact Name field commented out - not implemented in footer template yet */}
            {/* <Box className={classes.inputFieldContainer}>
              <Typography className={classes.inputFieldTitle}>
                Contact Name (Optional):
              </Typography>
              <TextField
                fullWidth
                id='contact-name'
                variant='outlined'
                size='small'
                className={classes.inputField}
                onChange={handleChange('contact_name')}
                value={footerData.contact_name}
                placeholder='e.g., Department Office'
              />
            </Box> */}
            <Box className={classes.inputFieldContainer}>
              <Typography className={classes.inputFieldTitle}>
                Contact Phone:
              </Typography>
              <TextField
                fullWidth
                id='contact-phone'
                variant='outlined'
                size='small'
                className={classes.inputField}
                onChange={handleChange('contact_phone')}
                onBlur={handleBlur('contact_phone')}
                value={footerData.contact_phone}
                placeholder='e.g., +91-1332-285311'
                error={touched.contact_phone && Boolean(fieldErrors.contact_phone)}
                helperText={touched.contact_phone && fieldErrors.contact_phone}
              />
            </Box>
            <Box className={classes.inputFieldContainer}>
              <Typography className={classes.inputFieldTitle}>
                Contact Email:
              </Typography>
              <TextField
                fullWidth
                id='contact-email'
                variant='outlined'
                size='small'
                type='email'
                className={classes.inputField}
                onChange={handleChange('contact_email')}
                onBlur={handleBlur('contact_email')}
                value={footerData.contact_email}
                placeholder='e.g., office@dept.iitr.ac.in'
                error={touched.contact_email && Boolean(fieldErrors.contact_email)}
                helperText={touched.contact_email && fieldErrors.contact_email}
              />
            </Box>
          </>
        )}

        {useCustomFooter && (
          <Box display='flex' justifyContent='end' marginTop='10px'>
            <StyledButton
              variant='contained'
              onClick={handleSubmit}
              disabled={loading || hasErrors}
            >
              {loading ? 'Saving...' : 'Update Footer'}
            </StyledButton>
          </Box>
        )}
      </Box>
    </Box>
  )
}

export default PageFooter
