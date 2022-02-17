import React, { useEffect, useState } from 'react'
import { Box, TextField, Typography, Snackbar } from '@material-ui/core'
import { useStyles } from '../index.module.css'
import { useDispatch, useSelector } from 'react-redux'
import { updateManagePageJson } from '../../../../redux/actions/Manage'
import { StyledButton } from '../../../../styles/button.module.css'
import { useToast } from '../../../hooks/toastProvider'

const PageSEO = ({ pid }) => {
  const classes = useStyles()
  const { generateToast } = useToast()

  const pageJson = useSelector(state => state.manage.pageJson)
  const [data, setData] = useState({ title: '', description: '', search: '' })
  const dispatch = useDispatch()

  useEffect(() => {
    let newTitle = ''
    let newDescription = ''
    let newSearch = ''
    if (Object.keys(pageJson).length === 0) return

    const head = pageJson.children.find(child => child.label === 'Head')
    if (head === undefined) return
    const children = head.children
    const titleJson = children.find(child => child.name === 'title')
    const descriptionJson = children.find(child => child.name === 'description')
    const searchJson = children.find(child => child.name === 'keywords')
    if (titleJson) newTitle = titleJson.content
    if (descriptionJson) newDescription = descriptionJson.content
    if (searchJson) newSearch = searchJson.content
    setData({
      title: newTitle,
      description: newDescription,
      search: newSearch
    })
  }, [pageJson])

  useEffect(() => {}, [data])

  const handleChange = name => e => {
    const value = e.target.value
    setData({ ...data, [name]: value })
  }

  const UPDATE_SUCCESS = 200
  const DRAFT_NOT_FOUND = 404

  const [updateLoading, setUpdateLoading] = useState(false)
  const [updateState, setUpdateState] = useState(UPDATE_SUCCESS)

  const showToast = status => {
    switch (status) {
      case UPDATE_SUCCESS:
        generateToast('success', 'Updated Page successfully')
        break
      case DRAFT_NOT_FOUND:
        generateToast(
          'warning',
          'Please edit and save something to Update the page'
        )
        break
      default:
        generateToast('error', 'Update Page failed')
        break
    }
  }

  const handleSubmit = () => {
    if (Object.keys(pageJson).length === 0) return

    const head = pageJson.children.find(child => child.label === 'Head')
    if (head === undefined) return
    const children = head.children
    const titleJson = children.find(child => child.name === 'title')
    const descriptionJson = children.find(child => child.name === 'description')
    const searchJson = children.find(child => child.name === 'keywords')
    titleJson.content = data.title
    descriptionJson.content = data.description
    searchJson.content = data.search
    head.children = [titleJson, descriptionJson, searchJson]
    pageJson.children[0] = head
    const body = pageJson.children.find(child => child.label === 'Body')
    if (body === undefined) return
    if (body.children[0]) {
      const titleBox = body.children[2].children[0]
      if (titleBox && titleBox.label === 'TitleBox') {
        titleBox.children[1].innerText = data.title
        titleBox.children[2].innerText = data.description
        // Breadcrumb
        titleBox.children[0].children[
          titleBox.children[0].children.length - 1
        ].innerText = data.title
        body.children[2].children[0] = titleBox
        pageJson.children[1] = body
      }
    }

    dispatch(
      updateManagePageJson(pid, pageJson, status => {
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
      <Typography className={classes.gridItemHeading}>Page SEO</Typography>
      <Box
        display='flex'
        flexDirection='column'
        className={classes.gridItemContent}
      >
        <Box className={classes.inputFieldContainer}>
          <Typography className={classes.inputFieldTitle}>
            Add meta title here:
          </Typography>
          <TextField
            fullWidth
            id='outlined-basic'
            variant='outlined'
            size='small'
            className={classes.inputField}
            onChange={handleChange('title')}
            value={data.title}
          />
        </Box>
        <Box className={classes.inputFieldContainer}>
          <Typography className={classes.inputFieldTitle}>
            Add meta description here:
          </Typography>
          <TextField
            fullWidth
            id='outlined-basic'
            variant='outlined'
            size='small'
            value={data.description}
            onChange={handleChange('description')}
            className={classes.inputField}
          />
        </Box>
        <Box className={classes.inputFieldContainer}>
          <Typography className={classes.inputFieldTitle}>
            Add search keywords here:
          </Typography>
          <TextField
            fullWidth
            id='outlined-basic'
            variant='outlined'
            size='small'
            value={data.search}
            onChange={handleChange('search')}
            className={classes.inputField}
          />
        </Box>
        <Box display='flex' justifyContent='end'>
          <StyledButton
            variant='contained'
            onClick={handleSubmit}
            disabled={updateLoading}
          >
            Update
          </StyledButton>
        </Box>
      </Box>
    </Box>
  )
}
export default PageSEO
