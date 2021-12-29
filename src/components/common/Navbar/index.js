import * as React from 'react'
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Avatar,
  Button,
  ListItemIcon,
  ListItemText,
  IconButton
} from '@material-ui/core'
import DefaultImage from '../../../../public/assets/logo.svg'
import ExitToAppIcon from '@material-ui/icons/ExitToApp'
import Menu from '@material-ui/core/Menu'
import MenuItem from '@material-ui/core/MenuItem'
import Divider from '@material-ui/core/Divider'
import useStyles from './navbar.module.css.js'
import { useSelector, useDispatch, shallowEqual } from 'react-redux'
import LogoutApiAction from '../../../../redux/actions/Login/logoutApiAction'
import Router from 'next/router'
import { colors } from '../../../../styles/colors.module.css'

function Navbar () {
  const [anchorEl, setAnchorEl] = React.useState(null)
  const open = Boolean(anchorEl)
  const { auth, loggedIn, user } = useSelector(
    state => ({
      loggedIn: state.login.loggedIn,
      user: state.login.user
    }),
    shallowEqual
  )

  React.useEffect(() => {}, [loggedIn])

  const dispatch = useDispatch()
  const handleClick = event => {
    setAnchorEl(event.currentTarget)
  }
  const handleClose = () => {
    setAnchorEl(null)
  }
  const logout = () => {
    dispatch(LogoutApiAction())
    Router.push('/login')
  }

  const navStyles = useStyles()
  return (
    <AppBar position='static'>
      <Toolbar className={navStyles.navbar}>
        <Box className={navStyles.leftNavbar}>
          <Box className={navStyles.img}>
            <DefaultImage />
          </Box>
          <Box>
            <Typography
              className={navStyles.titleFont}
              sx='typography'
              component='div'
            >
              CMS Generator
            </Typography>
          </Box>
        </Box>
        <Box className={navStyles.rightNavbar}>
          <Button className={navStyles.button} variant='contained'>
            <Typography
              className={navStyles.buttonText}
              sx='typography'
              component='div'
            >
              Explore UI Library
            </Typography>
          </Button>

          {loggedIn === true && user !== null && user != undefined && (
            <div>
              <IconButton className={navStyles.avatar} onClick={handleClick}>
                <Avatar src={user.display_picture} />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                className={navStyles.menu}
                onKeyDown={e => e.stopPropagation()}
                PaperProps={{
                  style: {
                    backgroundColor: colors.white,
                    boxShadow: 'none'
                  }
                }}
              >
                <MenuItem disableRipple onClick={handleClose}>
                  <ListItemText className={navStyles.name}>
                    {user.username}
                  </ListItemText>
                </MenuItem>
                <MenuItem disableRipple onClick={handleClose}>
                  <ListItemText className={navStyles.role}>
                    {user.is_cms_admin ? 'CMS-Admin' : 'CMS-User'}
                  </ListItemText>
                </MenuItem>
                <Divider className={navStyles.divider} />
                <MenuItem
                  disableRipple
                  onClick={logout}
                  className={navStyles.logout}
                >
                  <ListItemIcon>
                    <ExitToAppIcon />
                  </ListItemIcon>
                  <ListItemText className={navStyles.logoutText}>
                    Logout
                  </ListItemText>
                </MenuItem>
              </Menu>
            </div>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default Navbar
