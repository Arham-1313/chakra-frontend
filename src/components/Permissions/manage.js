import {
    AppBar,
    Box,
    Chip,
    FormControl,
    Input,
    InputLabel,
    MenuItem,
    Select,
    Tab,
    Tabs,
    TextField,
    Snackbar
  } from '@material-ui/core'
  import React, { useEffect, useState } from 'react'
  import useStyles from './index.module.css'
  import SearchIcon from '../../../public/assets/icons/search.svg'
  import GrantRoleIcon from '../../../public/assets/icons/grantRole.svg'
  import SpecialNodeIcon from '../../../public/assets/icons/SpecialNode.svg'
  import PageNodeIcon from '../../../public/assets/icons/pageNode.svg'
  import clsx from 'clsx'
  import CloseIcon from '@material-ui/icons/Close'
  import {
    StyledButton,
    StyledButtonGroup
  } from '../../../styles/button.module.css'
  import { useDispatch, useSelector } from 'react-redux'
  import MuiAlert from '@material-ui/lab/Alert'
  import { Autocomplete } from '@material-ui/lab'
  import { getAllNodes } from '../../../redux/actions/Home'
  import {
    getPages,
    getJoshFolders,
    createPermission
  } from '../../../redux/actions/Permissions'
  import { apiClient } from '../../utils/apiClient'
  import { getUserSearchAPIUrl } from '../../../urls'
  import { colors } from '../../../styles/colors.module.css'
  
  const ROLES = ['Node Maintainer', 'Page Maintainer', 'Josh User']
  
  const GRANT_SUCCESS = 201
  
  export default function GrantPermissionForm () {
    const classes = useStyles()
  
    const [nodes, setNodes] = React.useState({})
    const [joshFolders, setJoshFolders] = React.useState({})
    const [pages, setPages] = React.useState({})
    const [role, setRole] = React.useState('')
    const [selectedFolder, setSelectedFolder] = React.useState('')
    const [selectedPage, setSelectedPage] = React.useState('')
    const [selectedName, setSelectedName] = useState()
    const [searchName, setsearchName] = useState('')
    const [searchedOption, setSearchedOption] = useState([])
    const [disabled, setDisabled] = useState(false)
    const [showToast, setShowToast] = useState(false)
    const [grantStatus, setGrantStatus] = useState(GRANT_SUCCESS)
    const GRANT_SUCCESS = 201
  
    const dispatch = useDispatch()
  
    const Alert = props => {
      switch (grantStatus) {
        case GRANT_SUCCESS:
          return (
            <MuiAlert
              onClose={handleCloseToast}
              severity='success'
              elevation={6}
              variant='filled'
            >
              Permission Granted Successfully
            </MuiAlert>
          )
        default:
          return (
            <MuiAlert
              onClose={handleCloseToast}
              severity='error'
              elevation={6}
              variant='filled'
            >
              Permission Grant Failed
            </MuiAlert>
          )
      }
    }
    React.useEffect(() => {
      dispatch(
        getAllNodes(res => {
          if (res.status === 200) setNodes(res.data)
          else console.log(res)
        })
      )
      dispatch(
        getJoshFolders(res => {
          if (res.status === 200) setJoshFolders(res.data)
          else console.log(res)
        })
      )
    }, [])
  
    const handleChangeAccess = (event, newValue) => {
      var arr = newValue.map(person => person.id)
      setSelectedName([...new Set(arr)])
    }
  
    const handleReset = event => {
      setSelectedFolder('')
      setSelectedPage('')
      setSelectedName('')
    }
  
    const isSubmitDisabled = () => {
      if (
        selectedName === undefined ||
        selectedName.length === 0 ||
        role === ''
      ) {
        return true
      } else {
        console.log(selectedFolder)
        if (selectedFolder === null || selectedFolder === undefined) {
          return true
        } else {
          if (role === 'Page Maintainer') {
            if (selectedPage === undefined || selectedPage === null) return true
          }
        }
      }
      return false
    }
  
    React.useEffect(() => {
      setSelectedPage('')
    }, [selectedFolder])
  
    const handleChangeFolder = (event, value) => {
      if (value) {
        if (role === 'Page Maintainer') {
          dispatch(
            getPages(value.id, res => {
              if (res.status === 200) setPages(res.data)
              else console.log(res)
            })
          )
        }
        setSelectedFolder(value.id)
      } else {
        setSelectedFolder('')
      }
    }
  
    const handleSearch = e => {
      setsearchName(e.target.value)
      handleSearchRequest()
    }
  
    const handleChangePage = (event, value) => {
      if (value) {
        setSelectedPage(value.id)
      } else {
        setSelectedPage('')
      }
    }
  
    const handleRoleChange = e => {
      setRole(e.target.value)
    }
  
    const handleSearchRequest = () => {
      apiClient
        .get(getUserSearchAPIUrl(searchName))
        .then(function (response) {
          const arr = response.data.map(person => {
            return {
              id: person.id,
              name: `${person.full_name}, ${person.email}`
            }
          })
          setSearchedOption(arr)
        })
        .catch(function (error) {
          console.log(error)
        })
    }
    const handleSubmit = () => {
      setDisabled(true)
      if (selectedName === undefined || selectedName.length === 0 || role === '')
        return
      let data = {}
      if (role === 'Node Maintainer') data.role = 'nod'
      else if (role === 'Page Maintainer') data.role = 'pag'
      else if (role === 'Josh User') data.role = 'jos'
      if (role === 'Page Maintainer') {
        data.pk = [selectedPage]
      } else data.pk = [selectedFolder]
      data.users_pk = selectedName
      dispatch(
        createPermission(data, res => {
          setGrantStatus(res.status)
          setDisabled(false)
          setShowToast(true)
          handleReset()
        })
      )
    }
  
    const vertical = 'center'
    const horizontal = 'center'
    const handleCloseToast = () => {
      setShowToast(false)
    }
    return (
      <Box className={classes.permissionContainer}>
        <Box className={clsx(classes.fieldBox, classes.searchField)}>
          <span className={classes.fieldIcon}>
            <SearchIcon />
          </span>
          <FormControl className={clsx(classes.formControl)}>
            <Autocomplete
              multiple
              size='small'
              options={searchedOption}
              getOptionLabel={option => option.name}
              getOptionSelected={(option, value) => option.id === value.id}
              value={selectedName}
              onChange={handleChangeAccess}
              filterSelectedOptions
              renderInput={params => (
                <TextField
                  {...params}
                  variant='outlined'
                  value={searchName}
                  label='Grant Access To:'
                  placeholder={
                    selectedName && selectedName.length == 0
                      ? 'Find a user across Chakra'
                      : null
                  }
                />
              )}
              onInputChange={handleSearch}
              renderTags={(value, getTagProps) =>
                value.map((option, index) => {
                  return (
                    <Chip
                      key={index}
                      label={option.name}
                      className={classes.chip}
                    />
                  )
                })
              }
            />
          </FormControl>
        </Box>
        <Box className={clsx(classes.fieldBox, classes.dropDown)}>
          <span className={classes.fieldIcon}>
            <GrantRoleIcon />
          </span>
          <Box>
            <FormControl variant='outlined' className={classes.formControl}>
              <InputLabel id='demo-simple-select-outlined-label'>
                Grant Role
              </InputLabel>
              <Select
                defaultValue='Node Maintainer'
                value={role}
                onChange={handleRoleChange}
                label='Grant Role'
              >
                {ROLES.map((role, index) => {
                  return (
                    <MenuItem key={index} value={role}>
                      {role}
                    </MenuItem>
                  )
                })}
              </Select>
            </FormControl>
          </Box>
        </Box>
        <Box className={clsx(classes.fieldBox, classes.searchField)}>
          <span className={classes.fieldIcon}>
            <PageNodeIcon />
          </span>
          <FormControl className={clsx(classes.formControl)}>
            <Autocomplete
              options={role === 'Josh User' ? joshFolders : nodes}
              getOptionLabel={option => option.path}
              renderInput={params => (
                <TextField
                  margin='dense'
                  size='medium'
                  {...params}
                  label='Folder'
                  variant='outlined'
                />
              )}
              onChange={handleChangeFolder}
            />
          </FormControl>
        </Box>
        {role === 'Page Maintainer' && pages.length > 0 && (
          <Box className={clsx(classes.fieldBox, classes.searchField)}>
            <span className={classes.fieldIcon}>
              <PageNodeIcon />
            </span>
            <FormControl className={clsx(classes.formControl)}>
              <Autocomplete
                options={pages}
                getOptionLabel={option => option.title}
                renderInput={params => (
                  <TextField
                    margin='dense'
                    size='medium'
                    {...params}
                    label='Page'
                    variant='outlined'
                  />
                )}
                onChange={handleChangePage}
              />
            </FormControl>
          </Box>
        )}
        <Snackbar
          anchorOrigin={{ vertical, horizontal }}
          open={showToast}
          autoHideDuration={3000}
          onClose={handleCloseToast}
        >
          <Alert onClose={handleCloseToast} />
        </Snackbar>
        <StyledButtonGroup>
          <StyledButton variant='outlined' onClick={handleReset}>
            Reset
          </StyledButton>
          <StyledButton
            variant='contained'
            disabled={isSubmitDisabled() || disabled}
            onClick={handleSubmit}
          >
            Give Access
          </StyledButton>
        </StyledButtonGroup>
      </Box>
    )
  }
  