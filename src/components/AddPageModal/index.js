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
import MuiAlert from '@material-ui/lab/Alert'
import { Snackbar } from '@material-ui/core'

import { getUserSearchAPIUrl } from '../../../urls'
import { StyledButton } from '../../../styles/button.module.css'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchNodes,
  makeNewPage,
  getHomepageNode
} from '../../../redux/actions/Home'
import { apiClient } from '../../utils/apiClient'

export default function AddPageModal () {
  const styles = useStyles()
  const [personName, setPersonName] = useState()
  const [parentNode, setParentNode] = useState('')
  const [specialNode, setSpecialNode] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [template, setTemplate] = useState('')
  const [open, setOpen] = useState(false)
  const nodes = useSelector(state => state.home.nodes)
  const [searchName, setsearchName] = useState('')
  const [options, setOptions] = useState([])
  const CREATE_SUCCESS = 201

  const [createLoading, setCreateLoading] = useState(false)
  const [createState, setCreateState] = useState(CREATE_SUCCESS)
  const [createMsg, setCreateMsg] = useState('')
  const [showToast, setShowToast] = useState(false)

  const vertical = 'top'
  const horizontal = 'center'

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
    dispatch(fetchNodes())
    dispatch(getHomepageNode())
    handleSearchRequest()
  }, [open, createState])
  const options1 = [
    { id: 1, name: 'TEMPLATE 1' },
    { id: 2, name: 'TEMPLATE 2' },
    { id: 3, name: 'TEMPLATE 3' },
    { id: 4, name: 'TEMPLATE 4' },
    { id: 3, name: 'TEMPLATE 5' }
  ]

  const handleChangeParentNode = event => {
    setParentNode(event.target.value)
  }
  const handleChangeSpeciaLNode = event => {
    setSpecialNode(event.target.value)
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
  const handleClose = event => {
    setOpen(false)
  }

  function Alert (props) {
    switch (createState) {
      case CREATE_SUCCESS:
        return (
          <MuiAlert
            onClose={handleSnackbarClose}
            severity='success'
            elevation={6}
            variant='filled'
          >
            Created Page successfully
          </MuiAlert>
        )
      default:
        if (createMsg.msg === '' || createMsg.msg === undefined) {
          return (
            <MuiAlert
              onClose={handleSnackbarClose}
              severity='error'
              elevation={6}
              variant='filled'
            >
              Create Page failed
            </MuiAlert>
          )
        } else {
          return (
            <MuiAlert
              onClose={handleSnackbarClose}
              severity='error'
              elevation={6}
              variant='filled'
            >
              {createMsg.msg}
            </MuiAlert>
          )
        }
    }
  }

  const handleSnackbarClose = () => {
    setShowToast(false)
  }
  const handleSubmit = event => {
    const data = {
      title: title,
      description: description,
      parent_node_pk: parentNode,
      page_maintainers: personName
    }
    dispatch(
      makeNewPage(data, res => {
        setOpen(false)
        setCreateState(res.status)
        setCreateMsg(res.data)
        setCreateLoading(false)
        setShowToast(true)
      })
    )
  }
  const handleClickOpen = event => {
    setOpen(true)
  }

  return (
    <Box>
      <StyledButton variant='outlined' onClick={handleClickOpen}>
        Add new page
      </StyledButton>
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
              <Box display='flex' className={styles.specialParentNode}>
                <FormControl
                  // className={styles.specialnode}
                  size='small'
                  variant='outlined'
                  required
                >
                  <Autocomplete
                    id='combo-box-demo'
                    options={nodes}
                    getOptionLabel={option => option.path}
                    style={{ width: 300 }}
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
                  />
                  {/* <Select
                    labelId='labelSpecialNode'
                    className={styles.selectfield}
                    value={specialNode}
                    label='Special Node'
                    size='small'
                    onChange={handleChangeSpeciaLNode}
                  >
                    {nodes
                      ? Object.keys(nodes).map(node => (
                          <MenuItem key={node} value={node}>
                            {node}
                          </MenuItem>
                        ))
                      : null}
                  </Select> */}
                </FormControl>
                {/* <FormControl
                  className={styles.parentnode}
                  size='small'
                  variant='outlined'
                  required
                >
                  <InputLabel
                    id='labelParentNode'
                    className={styles.selectfieldLabel}
                  >
                    Parent Node
                  </InputLabel>
                  <Select
                    labelId='labelParentNode'
                    className={styles.selectfield}
                    value={parentNode}
                    onChange={handleChangeParentNode}
                    size='small'
                    label='Parent Node'
                  >
                    {specialNode !== ''
                      ? nodes[specialNode].map(node => (
                          <MenuItem key={node.id} value={node.id}>
                            {node.name}
                          </MenuItem>
                        ))
                      : null}
                  </Select>
                </FormControl> */}
              </Box>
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
                  Page Title (File Name):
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
                    {options1.map(node => (
                      <MenuItem key={node.name} value={node.id}>
                        {node.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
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
                    value={personName}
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
              </Box>
            </Box>
            <StyledButton
              onClick={handleSubmit}
              variant='contained'
              style={{ width: '12.5rem' }}
              disabled={
                title === '' ||
                description === '' ||
                parentNode === '' ||
                createLoading === true
              }
            >
              Create New Page
            </StyledButton>
          </Box>
        </Box>
      </Dialog>
      <Snackbar
        anchorOrigin={{ vertical, horizontal }}
        open={showToast}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
      >
        <Alert onClose={handleSnackbarClose} />
      </Snackbar>
    </Box>
  )
}
