import * as React from 'react'

import {
  Box,
  IconButton,
  ListItemText,
  MenuItem,
  Menu
} from '@material-ui/core'

// import AccordianIcon from '../../../../../public/assets/icons/component-icons/accordian.svg'
import useStyles from './ComponentPalette.module.css'
import DescriptionIcon from '../../../../../public/assets/icons/component-icons/description.svg'
import { components } from './config'
import CardIcon from '../../../../../public/assets/icons/component-icons/card.svg'
import { addChildComponentJSON } from '../utils'
import { useSelector, useDispatch } from 'react-redux'

import { setPageJson } from '../../../../../redux/actions/Edit'

export function GetIcon (props) {
  const classes = useStyles()
  switch (props.component) {
    case 'Description':
      return <DescriptionIcon className={classes.paletteIcon} />
    case 'Cards':
      return <CardIcon className={classes.paletteIcon} />
    default:
      return <></>
  }
}

export default function ComponentPalette (props) {
  const [open, setOpen] = React.useState({})
  const [anchorEl, setAnchorEl] = React.useState(null)
  const classes = useStyles()
  const editStore = useSelector(state => state.edit)
  const dispatch = useDispatch()

  const onClick = (e, entry) => {
    if (entry[1].types) {
      const newOpen = open
      newOpen[entry[0]] = true
      setOpen({ ...newOpen })
      setAnchorEl(e.currentTarget)
    } else {
      addComponent(entry)
    }
  }
  const addComponent = entry => {
    const newJson = addChildComponentJSON(
      editStore.activeComponentId,
      entry[1].dummy_json,
      editStore.pageJson
    )
    dispatch(
      setPageJson(props.pageId, newJson, status => {
        if (status !== 200) {
          console.log('Error setting page JSON')
        }
      })
    )
  }
  return (
    <Box className={classes.componentPalette}>
      {Object.entries(components).map((entry, index) => (
        <Box key={entry.key}>
          <IconButton
            // value={entry}
            className={classes.paletteButton}
            onClick={e => onClick(e, entry)}
          >
            <GetIcon component={entry[0]} />
          </IconButton>
          {entry[1].types && (
            <Menu
              anchorEl={anchorEl}
              open={open[entry[0]] ? open[entry[0]] : false}
              onClose={() => {
                const newOpen = open
                newOpen[entry[0]] = false
                setOpen({ ...newOpen })
              }}
              onKeyDown={e => e.stopPropagation()}
            >
              {Object.entries(entry[1].types).map(childEntry => (
                <MenuItem
                  key={childEntry.key}
                  disableRipple
                  onClick={e => {
                    addComponent(childEntry)
                  }}
                >
                  <ListItemText>{childEntry[0]}</ListItemText>
                </MenuItem>
              ))}
            </Menu>
          )}
        </Box>
      ))}
    </Box>
  )
}
