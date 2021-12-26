import * as React from 'react'

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Grid,
  Paper,
  experimentalStyled as styled
} from '@mui/material'

import { useSelector, useDispatch } from 'react-redux'

import { addNewSection } from '../CMSComponents/utils'
import { setPageJSON } from '../../../../redux/actions/Edit'

import CloseIcon from '../../../../public/assets/icons/close.svg'
import FullWidthIcon from '../../../../public/assets/icons/container-icons/fullwidth.svg'
import HalfWidthIcon from '../../../../public/assets/icons/container-icons/halfwidth.svg'
import SixtyFortyIcon from '../../../../public/assets/icons/container-icons/sixtyforty.svg'
import FortySixtyIcon from '../../../../public/assets/icons/container-icons/fortysixty.svg'
import EightyTwentyIcon from '../../../../public/assets/icons/container-icons/eightytwenty.svg'
import TwentyEightyIcon from '../../../../public/assets/icons/container-icons/twentyeighty.svg'
import useStyles from './AddSection.module.css'
import { button } from '../../../../styles/button.module.css'
import { colors } from '../../../../styles/colors.module.css'

const Item = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  padding: theme.spacing(2),
  textAlign: 'center',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  color: colors.ns7,
  width: '10rem'
}))

export default function AddSection (props) {
  const [open, setOpen] = React.useState(false)
  const [selected, setSelected] = React.useState(0)
  const [label, setLabel] = React.useState('FullWidthContainer')

  const editStore = useSelector(state => state.edit)
  const dispatch = useDispatch()

  const handleClickOpen = () => {
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
  }

  const handleSubmit = () => {
    const data = {
      label: label
    }
    const newJson = addNewSection(data, editStore.jsonData)
    console.log('DATA -- ', data, newJson, editStore.jsonData, props.pageId)
    dispatch(setPageJSON(props.pageId, newJson, () => {}))
    setOpen(false)
  }

  const handleOnClickGridItem = (idx, containerLabel) => {
    setLabel(containerLabel)
    setSelected(idx)
  }

  const getColor = idx => {
    if (selected === idx) return { background: colors.ns5 }
    else return { background: colors.containerInactive }
  }

  const classes = useStyles()
  return (
    <div>
      <Button variant='contained' onClick={handleClickOpen} sx={button}>
        Open form dialog
      </Button>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle className={classes.dialogTitle}>
          Add new section:
          <IconButton onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <DialogContentText className={classes.dialogContentText}>
            Choose a type of container to bind all the components
          </DialogContentText>
          <Grid
            container
            spacing={{ xs: 2, md: 3 }}
            columns={{ xs: 4, sm: 8, md: 12 }}
          >
            <Grid item xs={2} sm={4} md={4} key={0}>
              <Item style={getColor(0)}>
                <IconButton
                  name='FullWidthContainer'
                  onClick={() => handleOnClickGridItem(0, 'FullWidthContainer')}
                >
                  <FullWidthIcon />
                </IconButton>
                Full Width Container
              </Item>
            </Grid>
            <Grid item xs={2} sm={4} md={4} key={1}>
              <Item style={getColor(1)}>
                <IconButton
                  name='HalfWidthContainer'
                  onClick={() => handleOnClickGridItem(1, 'HalfWidthContainer')}
                >
                  <HalfWidthIcon />
                </IconButton>
                Half Width Container
              </Item>
            </Grid>
            <Grid item xs={2} sm={4} md={4} key={2}>
              <Item style={getColor(2)}>
                <IconButton
                  name='EightyTwentyContainer'
                  onClick={() =>
                    handleOnClickGridItem(2, 'EightyTwentyContainer')
                  }
                >
                  <EightyTwentyIcon />
                </IconButton>
                Eighty Twenty Container
              </Item>
            </Grid>
            <Grid item xs={2} sm={4} md={4} key={3}>
              <Item style={getColor(3)}>
                <IconButton
                  name='TwentyEightyContainer'
                  onClick={() =>
                    handleOnClickGridItem(3, 'TwentyEightyContainer')
                  }
                >
                  <TwentyEightyIcon />
                </IconButton>
                Twenty Eighty Container
              </Item>
            </Grid>
            <Grid item xs={2} sm={4} md={4} key={4}>
              <Item style={getColor(4)}>
                <IconButton
                  name='SixtyFortyContainer'
                  onClick={() =>
                    handleOnClickGridItem(4, 'SixtyFortyContainer')
                  }
                >
                  <SixtyFortyIcon />
                </IconButton>
                Sixty Forty Container
              </Item>
            </Grid>
            <Grid item xs={2} sm={4} md={4} key={5}>
              <Item style={getColor(5)}>
                <IconButton
                  name='FortySixtyContainer'
                  onClick={() =>
                    handleOnClickGridItem(5, 'FortySixtyContainer')
                  }
                >
                  <FortySixtyIcon />
                </IconButton>
                Forty Sixty Container
              </Item>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions disableSpacing className={classes.dialogAction}>
          <Button variant='contained' sx={button} onClick={handleSubmit}>
            Create new section
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  )
}
