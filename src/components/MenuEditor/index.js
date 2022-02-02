import {
  Box,
  Divider,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography
} from '@material-ui/core'
import React, { useState } from 'react'
import { StyledButton } from '../../../styles/button.module.css'
import {
  StyledTypographyDark,
  StyledTypographyPewterBlue
} from '../../../styles/typography.module.css'
import { useStyles } from './index.module.css'
import DeleteIcon from '../../../public/assets/icons/delete.svg'
import EditIcon from '../../../public/assets/icons/edit.svg'
import { colors } from '../../../styles/colors.module.css'
import SaveIcon from '@material-ui/icons/Save'

const ITEMS = [
  {
    title: 'Faculty',
    link: 'https://iitr.ac.in/department/faculty'
  },
  {
    title: 'Students',
    link: 'iitr.ac.in/departments/students'
  },
  {
    title: 'Alumni',
    link: 'iitr.ac.in/departments/students'
  }
]

export default function MenuEditor () {
  const classes = useStyles()

  const [specialNode, setSpecialNode] = useState('')
  const [parentNode, setParentNode] = useState('')
  const [editItem, setEditItem] = useState()
  const [editedNode, setEditedNode] = useState({ title: '', link: '' })
  const [newNode, setNewNode] = useState({ title: '', link: '' })

  const handleSpecialNodeChange = e => {
    setSpecialNode(e.target.value)
  }

  const handleParentNodeChange = e => {
    setParentNode(e.target.value)
  }

  const handleEdit = title => {
    if (editItem) {
      let oldIndex = ITEMS.findIndex(item => item.title === editItem)
      handleSave(oldIndex)
    }
    let currIndex = ITEMS.findIndex(item => item.title === title)
    setEditItem(title)
    setEditedNode({
      ...editedNode,
      title: ITEMS[currIndex].title,
      link: ITEMS[currIndex].link
    })
  }

  const handleSave = index => {
    ITEMS[index].title = editedNode.title
    ITEMS[index].link = editedNode.link
    setEditItem()
  }

  const handleCreate = () => {
    console.log(newNode)
  }

  const renderMenuItems = props => {
    return (
      <Box className={classes.menuItems}>
        <Grid container spacing={1}>
          {ITEMS.map((item, index) => (
            <React.Fragment key={item.id}>
              <Grid item xs={5}>
                {item.title === editItem ? (
                  <FormControl variant='outlined' style={{ width: '80%' }}>
                    <TextField
                      className={classes.editField}
                      id='outlined-basic'
                      variant='outlined'
                      defaultValue={item.title}
                      value={editedNode.title}
                      onChange={e =>
                        setEditedNode({ ...editedNode, title: e.target.value })
                      }
                    />
                  </FormControl>
                ) : (
                  <StyledTypographyPewterBlue>
                    {item.title}
                  </StyledTypographyPewterBlue>
                )}
              </Grid>
              <Grid item xs={5}>
                {item.title === editItem ? (
                  <FormControl variant='outlined' style={{ width: '95%' }}>
                    <TextField
                      className={classes.editField}
                      id='outlined-basic'
                      variant='outlined'
                      defaultValue={item.link}
                      value={editedNode.link}
                      onChange={e =>
                        setEditedNode({ ...editedNode, link: e.target.value })
                      }
                    />
                  </FormControl>
                ) : (
                  <StyledTypographyPewterBlue>
                    {item.link}
                  </StyledTypographyPewterBlue>
                )}
              </Grid>
              <Grid item xs={1}>
                {item.title === editItem ? (
                  <SaveIcon onClick={e => handleSave(index)} />
                ) : (
                  <EditIcon onClick={() => handleEdit(item.title)} />
                )}
              </Grid>
              <Grid item xs={1}>
                <DeleteIcon />
              </Grid>
            </React.Fragment>
          ))}
        </Grid>
        <Box className={classes.createNodeBox}>
          <TextField
            className={classes.textField}
            id='outlined-basic'
            label='Enter the node you wish to add within:'
            variant='outlined'
            onChange={e => setNewNode({ ...newNode, title: e.target.value })}
            value={newNode.title}
          />
          <TextField
            className={classes.textField}
            id='outlined-basic'
            label='The corresponding URL:'
            variant='outlined'
            onChange={e => setNewNode({ ...newNode, link: e.target.value })}
            value={newNode.link}
          />
          <Box>
            <StyledButton
              variant='contained'
              style={{ background: colors.ns6 }}
              onClick={handleCreate}
            >
              Create Node
            </StyledButton>
          </Box>
        </Box>
      </Box>
    )
  }

  const renderSelect = (label, options, value, handleChange) => {
    return (
      <Box>
        <FormControl variant='outlined' className={classes.formControl}>
          <InputLabel>{label}</InputLabel>
          <Select
            defaultValue='Node Maintainer'
            value={value}
            onChange={handleChange}
            label={label}
          >
            {options.map((role, index) => {
              return (
                <MenuItem key={index} value={role}>
                  {role}
                </MenuItem>
              )
            })}
          </Select>
        </FormControl>
      </Box>
    )
  }

  return (
    <Box className={classes.menuEditorContainer}>
      <StyledTypographyDark className={classes.menuTitle}>
        Edit menu Structure:{' '}
      </StyledTypographyDark>
      {renderSelect(
        'Select Special Node to edit within: ',
        ['A', 'B'],
        specialNode,
        handleSpecialNodeChange
      )}
      {renderSelect(
        'Select the parent node to modify: ',
        ['A', 'B'],
        parentNode,
        handleParentNodeChange
      )}
      <Box>
        <StyledButton variant='contained'>View menu items</StyledButton>
      </Box>
      <Divider style={{ marginTop: '20px' }} />
      {renderMenuItems([
        {
          title: 'Faculty',
          link: 'https://iitr.ac.in/department/faculty'
        },
        {
          title: 'Students',
          link: 'iitr.ac.in/departments/students'
        },
        {
          title: 'Alumni',
          link: 'iitr.ac.in/departments/students'
        }
      ])}
    </Box>
  )
}
