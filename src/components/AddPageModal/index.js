import React, { useState, useEffect } from 'react'
import TextField from '@material-ui/core/TextField'
import InputLabel from '@material-ui/core/InputLabel'
import MenuItem from '@material-ui/core/MenuItem'
import FormControl from '@material-ui/core/FormControl'
import Select from '@material-ui/core/Select'
import CloseIcon from '@material-ui/icons/Close'
import Box from '@material-ui/core/Box'
import Chip from '@material-ui/core/Chip'
import useStyles from './index.css'
import IconButton from '@material-ui/core/IconButton'
import Dialog from '@material-ui/core/Dialog'
import Autocomplete from '@material-ui/lab/Autocomplete'
import { getUserSearchAPIUrl } from '../../../urls'
import { StyledButton } from '../../../styles/button.module.css'
import { useDispatch, useSelector } from 'react-redux'
import clsx from 'clsx'
import {
  getAllNodes,
  createPage,
  getTemplates,
  publishAll,
  getPublishState,
  createNode
} from '../../../redux/actions/Home'
import { apiClient } from '../../utils/apiClient'
import { useToast } from '../../hooks/toastProvider'


export default function AddPageModal (props) {
  const styles = useStyles()
  const { generateToast } = useToast()

  const [personName, setPersonName] = useState()
  const [parentNode, setParentNode] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [template, setTemplate] = useState('')
  const [open, setOpen] = useState(false)
  const [nodes, setNodes] = useState({})
  const [searchName, setsearchName] = useState('')
  const [options, setOptions] = useState([])
  const CREATE_SUCCESS = 201
  const SUCCESS_PUBLISH_ALL = 200

  const [createLoading, setCreateLoading] = useState(false)
  const [createState, setCreateState] = useState(CREATE_SUCCESS)
  const [createMsg, setCreateMsg] = useState('')

  const [openPublishAll, setOpenPublishAll] = useState(false)
  const [withDraft, setWithDraft] = useState(null)
  const [publishAllStatus, setPublishAllStatus] = useState(false)

  const dispatch = useDispatch()
  const handleSearchRequest = () => {
    apiClient
      .get(getUserSearchAPIUrl(searchName), {
        withCredentials: true
      })
      .then(function (response) {
        const arr = response.data.map(person => {
          return {
            id: person.id,
            name: `${person.full_name}, ${person.email}`
          }
        })
        setOptions(arr)
      })
      .catch(function (error) {
        console.log(error)
      })
  }
  const handleSearch = event => {
    setsearchName(event.target.value)
    handleSearchRequest()
  }
  useEffect(() => {
    handleSearchRequest()
  }, [open, createState])
  const [templates, setTemplates] = React.useState([])

  const handleChangeParentNode = (event, value) => {
    if (value && value.id) {
      setParentNode(value.id)
      openPublishAll && checkPublishState(value.id)
    } else {
      setParentNode('')
    }
  }
  const handleChangeTitle = event => {
    setTitle(event.target.value)
  }
  const handleChangeDesc = event => {
    setDescription(event.target.value)
  }
  const handleChangeTemplate = event => {
    setTemplate(event.target.value)
  }
  const handleChangeAccess = (event, newValue) => {
    const arr = newValue.map(person => person.id)
    setPersonName([...new Set(arr)])
  }
  const handleChangeSelectDraft = event => {
    setWithDraft(event.target.value)
  }
  const handleClose = () => {
    setOpen(false)
    setTitle('')
    setDescription('')
    setTemplate('')
    setPersonName([])
  }

  const handleClosePublishAll = () => {
    setOpenPublishAll(false)
  }

  const showToast = res => {
    switch (res.status) {
      case CREATE_SUCCESS:
        generateToast('success', 'Created '+ props.text +' successfully')
        break
      default:
        if (res.data.msg === '' || res.data.msg === undefined) {
          generateToast('error', 'Create '+ props.text+' failed')
        } else {
          generateToast('error', res.data.msg)
        }
        break
    }
  }

  const showToastPublishAll = res => {
    switch (res.status) {
      case SUCCESS_PUBLISH_ALL:
        generateToast('success', 'Publishing folder in progress')
        break
      default:
        if (res.data.msg === '' || res.data.msg === undefined) {
          generateToast('error', 'Publish Page failed')
        } else {
          generateToast('error', res.data.msg)
        }
        break
    }
  }

  const handleSubmit = () => {
    if (props.isAddPage) {
      const data = {
        title: title,
        description: description,
        parent_node_pk: parentNode,
        page_maintainers: personName,
        template_id: template
      }
      dispatch(
        createPage(data, res => {
          setOpen(false)
          setCreateState(res.status)
          setCreateMsg(res.data)
          setCreateLoading(false)
          showToast(res)
          setTitle('')
          setDescription('')
          setTemplate('')
          setPersonName([])
        })
      )
    }
    else if(props.isNewNode){
      const data = {
        folder_name: title,
        parent_node_pk: parentNode,
      }
      dispatch(
        createNode(data, res => {
          setOpen(false)
          setCreateState(res.status)
          setCreateMsg(res.data)
          setCreateLoading(false)
          showToast(res)
          setTitle('')
        })
      )  
    }
  }
  const handleClickOpen = () => {
    setOpen(true)
    dispatch(
      getAllNodes(res => {
        if (res.status === 200) setNodes(res.data)
        else {
          console.log(res)
        }
      })
    )
    dispatch(
      getTemplates(res => {
        if (res.status === 200) {
          setTemplates(res.data)
        }
      })
    )
  }

  const handleOpenPublishAll = () => {
    setOpenPublishAll(true)
    dispatch(
      getAllNodes(res => {
        if (res.status === 200) setNodes(res.data)
        else {
          console.log(res)
        }
      })
    )
  }

  const handlePublishAll = () => {
    let data = {
      folder_pk: parentNode,
      include_draft: withDraft
    }
    dispatch(
      publishAll(data, res => {
        setOpenPublishAll(false)
        showToastPublishAll(res)
      })
    )
    setParentNode('')
    setWithDraft(null)
  }

  const checkPublishState = parentNode => {
    dispatch(
      getPublishState(parentNode, res => {
        if (res.data.msg === 'SUCCESS') {
          setPublishAllStatus(false)
        } else if (res.data.msg === 'PENDING') {
          let res = {
            status: 201,
            data: {
              msg: 'Publishing of this folder is already in progress'
            }
          }
          showToastPublishAll(res)
          setPublishAllStatus(true)
        }
      })
    )
  }

  return (
    <Box>
      <StyledButton variant='outlined' onClick={handleClickOpen}>
        Add a new {props.text}
      </StyledButton>
      {props.isAddPage&&<StyledButton
        variant='contained'
        className={styles.publishAllBtn}
        onClick={handleOpenPublishAll}
      >
        Publish All
      </StyledButton>
      }
      <Dialog open={open} onClose={handleClose} fullScreen>
        <Box className={styles.addpageContainer}>
          <Box className={styles.addpageForm} display='flex'>
            <Box display='flex' className={styles.headingClosebutton}>
              <Box>
                <p className={styles.headingText}> Add new page:</p>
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
                {nodes && nodes.length > 0 && (
                  <Autocomplete
                    className={styles.textfieldInput}
                    options={nodes}
                    getOptionLabel={option => option.path}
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
              {props.isTitle && (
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
                    {props.titleText}
                  </InputLabel>
                  <TextField
                    className={styles.textfieldInput}
                    margin='dense'
                    size='small'
                    value={title}
                    variant='outlined'
                    onChange={handleChangeTitle}
                  />
                </FormControl>
              )}

              {props.isDesc && (
                <FormControl
                  className={styles.textfieldControl}
                  variant='outlined'
                  required
                  displayEmpty
                >
                  <InputLabel
                    shrink
                    htmlFor='textfield-input'
                    className={styles.textfieldLabel}
                  >
                    Page description here:
                  </InputLabel>
                  <TextField
                    className={styles.textfieldInput}
                    margin='dense'
                    value={description}
                    variant='outlined'
                    onChange={handleChangeDesc}
                  />
                </FormControl>
              )}
              <Box
                display='flex'
                justifyContent='space-between'
                className={styles.templateAccess}
              >
                {props.isTemplate && (
                  <FormControl
                    className={styles.initialtemplate}
                    size='small'
                    variant='outlined'
                    displayEmpty
                  >
                    <InputLabel
                      id='initialtemplate'
                      className={styles.selectfieldLabel}
                    >
                      Initial Template
                    </InputLabel>
                    <Select
                      labelId='initialtemplate'
                      className={styles.selectfield}
                      value={template}
                      label='Initial Template '
                      size='small'
                      onChange={handleChangeTemplate}
                    >
                      <MenuItem value={-1}>
                        <em>None</em>
                      </MenuItem>
                      {templates.map(node => (
                        <MenuItem key={node.name} value={node.id}>
                          {node.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                )}
                {props.isUserSearch && (
                  <FormControl
                    className={styles.accessfield}
                    size='small'
                    variant='outlined'
                  >
                    <Autocomplete
                      multiple
                      size='small'
                      options={options}
                      getOptionLabel={option => option.name}
                      // value={personName}
                      onChange={handleChangeAccess}
                      filterSelectedOptions
                      renderInput={params => (
                        <TextField
                          {...params}
                          variant='outlined'
                          value={searchName}
                          label='Grant Access To:'
                          placeholder='Search user'
                          InputLabelProps={{
                            shrik: true,
                            className: styles.selectfieldLabel
                          }}
                        />
                      )}
                      onInputChange={handleSearch}
                      renderTags={(value, getTagProps) =>
                        value.map((option, index) => (
                          <Chip
                            key={index}
                            label={option.name}
                            className={styles.selectedValues}
                          />
                        ))
                      }
                    />
                  </FormControl>
                )}
              </Box>
            </Box>
            <StyledButton
              onClick={handleSubmit}
              variant='contained'
              style={{ width: '12.5rem' }}
              disabled={
                (props.isAddPage &&
                  (title === '' ||
                    description === '' ||
                    parentNode === '' ||
                    createLoading === true)) ||
                (props.isNewNode &&
                  (title === '' || parentNode === '' || createLoading === true))
              }
            >
              Create New {props.text}
            </StyledButton>
          </Box>
        </Box>
      </Dialog>

      {/* Publish All */}
      <Dialog open={openPublishAll} onClose={handleClosePublishAll} fullScreen>
        <Box className={styles.addpageContainer}>
          <Box
            className={clsx(styles.addpageForm, styles.publishAll)}
            display='flex'
          >
            <Box display='flex' className={styles.headingClosebutton}>
              <Box>
                <p className={styles.headingText}>Publish Pages:</p>
              </Box>
              <Box>
                <IconButton aria-label='delete' onClick={handleClosePublishAll}>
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
                {nodes && nodes.length > 0 && (
                  <Autocomplete
                    className={styles.textfieldInput}
                    options={nodes}
                    getOptionLabel={option => option.path}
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
              <Box
                display='flex'
                justifyContent='space-between'
                className={styles.templateAccess}
              >
                <FormControl
                  className={styles.initialtemplate}
                  size='small'
                  variant='outlined'
                  displayEmpty
                  fullWidth
                >
                  <InputLabel
                    id='initialtemplate'
                    className={styles.selectfieldLabel}
                  >
                    Select type of publish
                  </InputLabel>
                  <Select
                    labelId='initialtemplate'
                    className={styles.selectfield}
                    value={withDraft}
                    label='Initial Template '
                    size='small'
                    onChange={handleChangeSelectDraft}
                  >
                    <MenuItem value={true}>Publish with draft</MenuItem>
                    <MenuItem value={false}>Publish menu items</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>
            <StyledButton
              onClick={handlePublishAll}
              variant='contained'
              style={{ width: '12.5rem' }}
              disabled={
                parentNode === '' || withDraft === null || publishAllStatus
              }
            >
              Publish
            </StyledButton>
          </Box>
        </Box>
      </Dialog>
    </Box>
  )
}
