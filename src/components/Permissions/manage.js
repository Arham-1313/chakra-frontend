import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Snackbar,
  Grid,
  Divider
} from '@material-ui/core'
import React, { useEffect, useState } from 'react'
import useStyles from './index.module.css'
import GrantRoleIcon from '../../../public/assets/icons/grantRole.svg'
import PageNodeIcon from '../../../public/assets/icons/pageNode.svg'
import clsx from 'clsx'
import {
  StyledButton,
  StyledButtonGroup
} from '../../../styles/button.module.css'
import { useDispatch } from 'react-redux'
import MuiAlert from '@material-ui/lab/Alert'
import { Autocomplete } from '@material-ui/lab'
import { getAllNodes } from '../../../redux/actions/Home'
import {
  getPages,
  getJoshFolders,
  getPermission,
  deletePermission
} from '../../../redux/actions/Permissions'
import DeleteIcon from '../../../public/assets/icons/delete.svg'
import {
  StyledTypographyDark,
  StyledTypographyPewterBlue
} from '../../../styles/typography.module.css'

const ROLES = ['Node Maintainer', 'Page Maintainer', 'Josh User']

const NODE_MAINTAINER = 'nod'
const PAGE_MAINTAINER = 'pag'
const JOSH_USER = 'jos'

// const GRANT_SUCCESS = 201

const getRoleDisplayName = role => {
  switch (role) {
    case NODE_MAINTAINER:
      return 'Node Maintainer'
    case PAGE_MAINTAINER:
      return 'Page Maintainer'
    case JOSH_USER:
      return 'Josh User'
  }
}

function PermissionsTable(props) {
  const classes = useStyles()

  React.useEffect(() => {
    console.log('Re rendering')
  }, [props, props.permission])

  return (
    <Box className={classes.gridItemContainer}>
      <Box display='flex' justifyContent='space-between' alignItems='center'>
        <StyledTypographyDark className={classes.gridItemHeading}>
          Permissions:
        </StyledTypographyDark>
      </Box>
      <Box className={classes.pageAccessContainer}>
        <Grid container spacing={1}>
          {props.permissions.map(permission => {
            return (
              <React.Fragment key={permission.id}>
                <Grid item xs={4}>
                  <StyledTypographyPewterBlue>
                    {permission.user.full_name}
                  </StyledTypographyPewterBlue>
                </Grid>
                <Grid item xs={4}>
                  <StyledTypographyPewterBlue>
                    {permission.user.email}
                  </StyledTypographyPewterBlue>
                </Grid>
                <Grid item xs={3}>
                  <StyledTypographyPewterBlue>
                    {getRoleDisplayName(permission.role)}
                  </StyledTypographyPewterBlue>
                </Grid>
                <Grid item xs={1}>
                  <DeleteIcon
                    onClick={e => {
                      props.onDelete(permission.id)
                    }}
                  />
                </Grid>
              </React.Fragment>
            )
          })}
        </Grid>
      </Box>
    </Box>
  )
}

export default function ManagePermissionForm() {
  const classes = useStyles()

  const [nodes, setNodes] = React.useState({})
  const [joshFolders, setJoshFolders] = React.useState({})
  const [pages, setPages] = React.useState({})
  const [role, setRole] = React.useState('')
  const [selectedFolder, setSelectedFolder] = React.useState('')
  const [selectedPage, setSelectedPage] = React.useState('')
  const [disabled, setDisabled] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [grantStatus, setPermissionListStatus] = useState(GRANT_SUCCESS)
  const [permissionData, setPermissionData] = useState([])

  const GRANT_SUCCESS = 200

  const dispatch = useDispatch()

  const handleDelete = id => {
    dispatch(
      deletePermission(id, res => {
        console.log(res)
        if (res.status === 200) {
          const data = {}
          if (role === 'Node Maintainer') data.role = 'nod'
          else if (role === 'Page Maintainer') data.role = 'pag'
          else if (role === 'Josh User') data.role = 'jos'
          if (role === 'Page Maintainer') {
            data.pk = selectedPage
          } else data.pk = selectedFolder
          dispatch(
            getPermission(data, res => {
              if (res.status === 200) {
                setPermissionData(res.data)
                setDisabled(false)
                handleReset()
              } else {
                setPermissionListStatus(res.status)
                setShowToast(true)
              }
            })
          )
        }
      })
    )
  }

  const Alert = () => {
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
  React.useEffect(() => { }, [permissionData])

  const handleReset = event => {
    setSelectedPage('')
    setRole('')
    setSelectedFolder('')
    setPermissionData([])
  }

  const isSubmitDisabled = () => {
    if (role === '') {
      return true
    } else {
      console.log(selectedFolder)
      if (selectedFolder === null || selectedFolder === undefined || selectedFolder === '') {
        return true
      } else {
        if (role === 'Page Maintainer') {
          if (selectedPage === undefined || selectedPage === null || selectedPage === '') return true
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

  const handleChangePage = (event, value) => {
    if (value) {
      setSelectedPage(value.id)
    } else {
      setSelectedPage('')
    }
  }

  const handleRoleChange = e => {
    setRole(e.target.value)
    setSelectedFolder('')
  }

  const handleSubmit = () => {
    setDisabled(true)
    if (role === '') {
      return
    }
    const data = {}
    if (role === 'Node Maintainer') data.role = 'nod'
    else if (role === 'Page Maintainer') data.role = 'pag'
    else if (role === 'Josh User') data.role = 'jos'
    if (role === 'Page Maintainer') {
      data.pk = selectedPage
    } else data.pk = selectedFolder
    dispatch(
      getPermission(data, res => {
        if (res.status === 200) {
          console.log(res)
          setPermissionData(res.data)
          setDisabled(false)
        } else {
          setPermissionListStatus(res.status)
          setShowToast(true)
        }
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
      <Box className={clsx(classes.fieldBox, classes.dropDown)}>
        <span className={classes.fieldIcon}>
          <GrantRoleIcon />
        </span>
        <Box>
          <FormControl variant='outlined' className={classes.formControl}>
            <InputLabel>Grant Role</InputLabel>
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
            key={role === '' ? true : false}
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
          View Access
        </StyledButton>
      </StyledButtonGroup>
      {permissionData && (
        <>
          <Divider style={{ marginTop: '20px' }} />
          <PermissionsTable
            permissions={permissionData}
            onDelete={handleDelete}
          />
        </>
      )}
    </Box>
  )
}
