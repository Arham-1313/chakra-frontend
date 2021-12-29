import * as React from 'react'
import { AppBar, Toolbar, Typography, Box, Avatar, Button } from '@material-ui/core'
import DefaultImage from '../../../../public/assets/logo.svg'
import ExitToAppIcon from '@material-ui/icons/ExitToApp';
import Menu from '@material-ui/core/Menu'
import MenuItem from '@material-ui/core/MenuItem'
import Divider from '@material-ui/core/Divider'
import useStyles from './navbar.module.css.js'
import { useSelector, useDispatch, shallowEqual } from 'react-redux'
import LogoutApiAction from '../../../../redux/actions/Login/logoutApiAction'
import Router from 'next/router'

function Navbar() {
  const [anchorEl, setAnchorEl] = React.useState(null)
  const open = Boolean(anchorEl)
  const { auth, loggedIn, user } = useSelector(
    state => ({
      user: state.login.user
    }),
    shallowEqual
  )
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
      <Toolbar className={navStyles.navbar} variant='dense'>
        <Box className={navStyles.leftNavbar}>
          <Box className={navStyles.img}>
            <DefaultImage />
          </Box>
          <Box className={navStyles.title}>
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
          <Avatar className={navStyles.avatar} onClick={handleClick} />
          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            className={navStyles.menu}
            onKeyDown={e => e.stopPropagation()}
            PaperProps={{
              style: {
                width: '17.5rem',
                height: '7.625rem',
                backgroundImage: 'url("../assets/dropdown.svg")',
                backgroundColor: 'none',
                boxShadow: 'none'
              }
            }}
          >
            <MenuItem
              disableRipple
              onClick={handleClose}
              className={navStyles.name}
            >
              {user !== null && user.username}
            </MenuItem>
            <MenuItem
              disableRipple
              onClick={handleClose}
              className={navStyles.role}
            >
              {(user !== null && user.is_cms_admin) ? "CMS-Admin" : "CMS-User"}
            </MenuItem>
            <Divider className={navStyles.divider} />
            <MenuItem
              disableRipple
              onClick={logout}
              className={navStyles.logout}
            >
              <ExitToAppIcon />
              <Typography className={navStyles.logoutText}>Logout</Typography>
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default Navbar
