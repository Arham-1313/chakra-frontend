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
import React, { useEffect, useState } from 'react'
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
import { useDispatch, useSelector } from 'react-redux'
import { getAllMenus, getMenu, updateMenu } from '../../../redux/actions/Menu'
import { useToast } from '../../hooks/toastProvider'

export default function MenuEditor () {
  const classes = useStyles()
  const dispatch = useDispatch()
  const { generateToast } = useToast()
  const menuStore = useSelector(state => state.menu)

  const [availableMenus, setAvailableMenus] = useState([])
  const [specialNode, setSpecialNode] = useState({})
  const [menu, setMenu] = useState({})

  const [availableNodes, setAvailableNodes] = useState([])
  const [parentNode, setParentNode] = useState('')
  const [selectedNode, setSelectedNode] = useState({ node: '', subNode: '' })

  const [menuItems, setMenuItems] = useState([])

  const [editItem, setEditItem] = useState()
  const [editedNode, setEditedNode] = useState({
    title: '',
    link: '',
    orig_title: ''
  })
  const [newNode, setNewNode] = useState({
    title: '',
    link: ''
  })

  const handleSpecialNodeChange = e => {
    setEditItem()
    setSpecialNode(e.target.value)
  }

  const handleParentNodeChange = e => {
    let node = e.target.value
    setEditItem()
    setParentNode(node)
    setMenuItems([])
    if (node !== '') {
      setSelectedNode({ node: node.split('/')[0], subNode: node.split('/')[1] })
    }
  }

  const handleEdit = title => {
    if (editItem) {
      let oldIndex = menuItems.findIndex(item => item.title === editItem)
      handleSave(oldIndex)
    }
    let currIndex = menuItems.findIndex(item => item.title === title)
    setEditItem(title)
    setEditedNode({
      ...editedNode,
      title: menuItems[currIndex].title,
      link: menuItems[currIndex].link,
      orig_title: menuItems[currIndex].orig_title
    })
  }

  const handleSave = index => {
    if (menuItems[index]) {
      menuItems[index].title = editedNode.title
      menuItems[index].link = editedNode.link
      menuItems[index].orig_title = editedNode.orig_title
    }
    setEditItem()
    handleUpdate()
  }

  const handleDelete = async title => {
    let updatedMenuItems = await menuItems.filter(item => {
      return item.title !== title
    })
    setMenuItems(updatedMenuItems)
    handleUpdate(updatedMenuItems)
  }

  const handleCreate = () => {
    setEditItem()
    if (newNode.title === '' || newNode.link === '') return
    let isTitleAvailable = true
    menuItems.map(item => {
      if (item.title === newNode.title) {
        isTitleAvailable = false
        generateToast('error', 'Node with same name already exists')
        return
      }
    })
    if (isTitleAvailable) {
      menuItems.push({ ...newNode, orig_title: newNode.title })
      setNewNode({ title: '', link: '' })
      handleUpdate()
    }
  }

  const handleUpdate = (updatedMenuItems = menuItems) => {
    menuItems = updatedMenuItems
    // console.log('selectedNode', selectedNode)
    // console.log('menu', menu)
    // console.log('menuItems', menuItems)
    if (menuItems.length === 0 || menu === {}) return
    if (
      selectedNode.node !== '' &&
      selectedNode.subNode !== '' &&
      selectedNode.subNode !== undefined
    ) {
      let updatedMenu = menu
      let rootIndex = menuItems.findIndex(
        item => item.title === selectedNode.subNode
      )
      let subMenu =
        updatedMenu.menu[selectedNode.node].sub_menu[selectedNode.subNode]
      subMenu.link = menuItems[rootIndex].link
      let newObj = {}

      for (var i = 0; i < menuItems.length; i++) {
        if (i === rootIndex) continue
        if (subMenu.sub_menu && subMenu.sub_menu[menuItems[i].orig_title]) {
          newObj[menuItems[i].title] = {
            ...subMenu.sub_menu[menuItems[i].orig_title],
            link: menuItems[i].link
          }
        } else {
          newObj[menuItems[i].title] = { link: menuItems[i].link }
        }
      }
      subMenu.sub_menu = newObj
      dispatch(
        updateMenu(menu.id, updatedMenu.menu, status => {
          // console.log('SubMenu updated', status, updatedMenu)
          if (status === 200) generateToast('success', 'Menu updated')
          else generateToast('error', 'Menu updation failed')
        })
      )
    } else if (selectedNode.node !== '' && selectedNode.node !== undefined) {
      let updatedMenu = menu
      let rootIndex = menuItems.findIndex(
        item => item.title === selectedNode.node
      )
      let tMenu = updatedMenu.menu[selectedNode.node]
      tMenu.link = menuItems[rootIndex].link
      let newObj = {}
      for (var i = 0; i < menuItems.length; i++) {
        if (i === rootIndex) continue
        if (tMenu.sub_menu[menuItems[i].orig_title]) {
          newObj[menuItems[i].title] = {
            ...tMenu.sub_menu[menuItems[i].orig_title],
            link: menuItems[i].link
          }
        } else {
          newObj[menuItems[i].title] = { link: menuItems[i].link, sub_menu: {} }
        }
      }
      tMenu.sub_menu = newObj
      dispatch(
        updateMenu(menu.id, updatedMenu.menu, status => {
          // console.log('Menu updated', status, updatedMenu)
          if (status === 200) generateToast('success', 'Menu updated')
          else generateToast('error', 'Menu updation failed')
        })
      )
    }
  }

  useEffect(() => {
    dispatch(
      getAllMenus(status => {
        // console.log(status)
      })
    )
  }, [])

  useEffect(() => {
    setAvailableNodes([])
    if (specialNode.id) {
      dispatch(
        getMenu(specialNode.id, status => {
          // console.log(status)
        })
      )
    }
  }, [specialNode])

  useEffect(() => {
    // console.log('menuStore', menuStore)
    if (menuStore) {
      if (menuStore.availableMenus.length > 0) {
        setAvailableMenus(menuStore.availableMenus)
      }
      if (menuStore.menu !== {} || menuStore.menu !== undefined) {
        setMenu(menuStore.menu)
        let updatedMenu = menuStore.menu.menu
        let updatedNodes = []
        if (updatedMenu) {
          const keys = Object.keys(updatedMenu)
          for (let i = 0; i < keys.length; i++) {
            const key = keys[i]
            updatedNodes.push(key)
            let subMenu = updatedMenu[key].sub_menu
            const subKeys = Object.keys(subMenu)
            for (let j = 0; j < subKeys.length; j++) {
              const subKey = subKeys[j]
              updatedNodes.push(`${key}/${subKey}`)
              if (subMenu[subKey].sub_menu) {
              }
            }
          }
          setAvailableNodes(updatedNodes)
        }
      }
    }
  }, [menuStore])

  const handleViewItems = () => {
    if (
      selectedNode.node !== '' &&
      selectedNode.subNode !== '' &&
      selectedNode.subNode !== undefined
    ) {
      let updatedItems = []
      let node = menu.menu[selectedNode.node].sub_menu[selectedNode.subNode]
      updatedItems.push({
        title: selectedNode.subNode,
        link: node.link,
        orig_title: selectedNode.subNode
      })
      if (node.sub_menu) {
        const keys = Object.keys(node.sub_menu)
        for (let i = 0; i < keys.length; i++) {
          let key = keys[i]
          let link = node.sub_menu[key].link
          updatedItems.push({ title: key, link: link, orig_title: key })
        }
      }
      setMenuItems(updatedItems)
    } else if (selectedNode.node !== '') {
      let updatedItems = []
      let node = menu.menu[selectedNode.node]
      updatedItems.push({
        title: selectedNode.node,
        link: node.link,
        orig_title: selectedNode.node
      })
      if (node.sub_menu) {
        const keys = Object.keys(node.sub_menu)
        for (let i = 0; i < keys.length; i++) {
          let key = keys[i]
          let link = node.sub_menu[key].link
          updatedItems.push({ title: key, link: link, orig_title: key })
        }
      }
      setMenuItems(updatedItems)
    }
  }

  const renderMenuItems = props => {
    return (
      <Box className={classes.menuItems}>
        <Grid container spacing={1}>
          {menuItems.map((item, index) => (
            <React.Fragment key={item.id}>
              <Grid item xs={5}>
                {item.title === editItem &&
                (selectedNode.subNode !== '' &&
                selectedNode.subNode !== undefined
                  ? item.title !== selectedNode.subNode
                  : item.title !== selectedNode.node) ? (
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
                  <SaveIcon
                    style={{ cursor: 'pointer' }}
                    onClick={e => handleSave(index)}
                  />
                ) : (
                  <EditIcon
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleEdit(item.title)}
                  />
                )}
              </Grid>
              <Grid item xs={1}>
                {(selectedNode.subNode !== '' &&
                selectedNode.subNode !== undefined
                  ? item.title !== selectedNode.subNode
                  : item.title !== selectedNode.node) && (
                  <DeleteIcon
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleDelete(item.title)}
                  />
                )}
              </Grid>
            </React.Fragment>
          ))}
        </Grid>
        <Box className={classes.createNodeBox}>
          <TextField
            className={classes.textField}
            id='filled-basic'
            label='Enter the node you wish to add within:'
            variant='filled'
            onChange={e =>
              setNewNode({
                ...newNode,
                title: e.target.value
              })
            }
            value={newNode.title}
          />
          <TextField
            className={classes.textField}
            id='filled-basic'
            label='The corresponding URL:'
            variant='filled'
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
            defaultValue=''
            value={value}
            onChange={handleChange}
            label={label}
          >
            {options.map((menu, index) => {
              return (
                <MenuItem key={index} value={menu}>
                  {options === availableMenus ? menu.folder : menu}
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
        availableMenus,
        specialNode.folder,
        handleSpecialNodeChange
      )}
      {renderSelect(
        'Select the parent node to modify: ',
        availableNodes,
        parentNode,
        handleParentNodeChange
      )}
      <Box>
        <StyledButton variant='contained' onClick={handleViewItems}>
          View menu items
        </StyledButton>
      </Box>
      <Divider style={{ marginTop: '20px' }} />
      {renderMenuItems()}
    </Box>
  )
}
