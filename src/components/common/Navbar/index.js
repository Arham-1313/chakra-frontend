import * as React from 'react'
import {
  AppBar,
  Toolbar,
  Box,
  Avatar,
  ListItemIcon,
  ListItemText,
  IconButton,
} from '@material-ui/core'
import DefaultImage from '../../../../public/assets/logo.svg'
import ExitToAppIcon from '@material-ui/icons/ExitToApp'
import Menu from '@material-ui/core/Menu'
import MenuItem from '@material-ui/core/MenuItem'
import Divider from '@material-ui/core/Divider'
import useStyles from './navbar.module.css.js'
import { useSelector, useDispatch, shallowEqual } from 'react-redux'
import LogoutApiAction from '../../../../redux/actions/Login/logoutApiAction'
import Router, { useRouter } from 'next/router'
import { colors } from '../../../../styles/colors.module.css'
import { StyledTypographyDark } from '../../../../styles/typography.module.css'
import { StyledButton } from '../../../../styles/button.module.css'
import Link from 'next/link'

function Navbar() {
  const [anchorEl, setAnchorEl] = React.useState(null)
  const open = Boolean(anchorEl)
  const { loggedIn, user, login } = useSelector(
    state => ({
      loggedIn: state.login.loggedIn,
      user: state.login.user,
      login: state.login,
    }),
    shallowEqual
  )
  const router = useRouter()
  const loginStore = useSelector(state => state.login)

  React.useEffect(() => {}, [loginStore])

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
  const openLibrary = () => {
    window.open(
      'https://channeli.in/media/Component_CMS_UI_library.pdf',
      '_blank'
    )
  }

  const navStyles = useStyles()
  return (
    <AppBar position='static'>
      <Toolbar className={navStyles.navbar}>
        <Link href='/home/'>
          <a>
            <Box
              className={navStyles.leftNavbar}
              onClick={() => {
                router.push('/home/')
              }}
            >
              <Box className={navStyles.img}>
                <DefaultImage />
              </Box>

              <Box>
                <StyledTypographyDark
                  className={navStyles.titleFont}
                  component='div'
                >
                  Chakra
                </StyledTypographyDark>
              </Box>
            </Box>
          </a>
        </Link>
        <Box className={navStyles.rightNavbar}>
          <StyledButton variant='contained' onClick={openLibrary}>
            Explore UI Library
          </StyledButton>

          {loginStore.loggedIn === true &&
            loginStore.user !== null &&
            loginStore.user !== undefined && (
              <div>
                <IconButton className={navStyles.avatar} onClick={handleClick}>
                  <Avatar src={loginStore.user.display_picture} />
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
                      boxShadow: 'none',
                    },
                  }}
                >
                  <MenuItem disableRipple onClick={handleClose}>
                    <ListItemText className={navStyles.name}>
                      {loginStore.user.full_name}
                    </ListItemText>
                  </MenuItem>
                  <MenuItem disableRipple onClick={handleClose}>
                    <ListItemText className={navStyles.role}>
                      {loginStore.user.is_chakra_admin
                        ? 'Chakra-Admin'
                        : 'Chakra-User'}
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
