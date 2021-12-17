import * as React from 'react';
import { AppBar, Toolbar, Typography, IconButton, Box, Avatar, Button, Container } from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import DefaultImage from '../../../assets/menu-grid-svgrepo-com-1.jpg';
import dropdown from '../../../assets/dropdown.svg';
import Image from 'next/image';
import navStyles from '../../../../styles/navbar.module.css';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Divider from '@mui/material/Divider';

function Navbar() {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <AppBar position="static">
      <Toolbar className={navStyles.navbar} variant="dense">
        <Box className={navStyles.img}  >
          <Image src={DefaultImage}/>
        </Box>
        <Box className={navStyles.title}>
          <Typography className={navStyles.titleFont} sx="typography" component="div">
            CMS Generator
          </Typography>
        </Box>
        <Button className={navStyles.button }variant="contained">
          <Typography className={navStyles.buttonText} sx="typography" component="div">
            Explore UI Library
          </Typography>
        </Button>
        <Avatar className={ navStyles.avatar } onClick={handleClick}></Avatar>
          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            className={navStyles.menu}
            PaperProps={{
              style: {
                width: '17.5rem',
                height: '8.625rem',
                backgroundImage: 'url("../assets/dropdown.svg")',
                backgroundColor: 'none',
                boxShadow: '0',
              },
            }}
          > 
            <MenuItem onClick={handleClose} className={navStyles.name}>
              Yavnika Garg
            </MenuItem>
            <MenuItem onClick={handleClose} className={navStyles.role}>
              Maintainer
            </MenuItem>
            <Divider className={navStyles.divider} />
          </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
