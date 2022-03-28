import {
  Box,
  Divider,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField
} from '@material-ui/core'
import React, { useEffect, useState } from 'react'
import { StyledButton } from '../../../styles/button.module.css'
import {
  StyledTypographyDark,
  StyledTypographyPewterBlue
} from '../../../styles/typography.module.css'
import { useStyles } from './index.module.css'
import { colors } from '../../../styles/colors.module.css'
import { useDispatch, useSelector } from 'react-redux'
import {
  getAllMenus,
  getMenu,
  resetMenu,
  updateMenu
} from '../../../redux/actions/Menu'
import { useToast } from '../../hooks/toastProvider'
import { MenuItemDraggable } from './MenuItem'
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd'

export default function MenuEditor () {
  const classes = useStyles()
  const dispatch = useDispatch()
  const { generateToast } = useToast()
  const menuStore = useSelector(state => state.menu)

  const [specialNode, setSpecialNode] = useState({})
  const [availableNodes, setAvailableNodes] = useState([])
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

  const reorderMenuItems = (list, startIndex, endIndex) => {
    const result = Array.from(list)
    const [removed] = result.splice(startIndex, 1)
    result.splice(endIndex, 0, removed)
    return result
  }

  const onDragEnd = result => {
    if (
      !result.destination ||
      result.source.index === 0 ||
      result.destination.index === 0
    ) {
      return
    }
    const updatedMenuItems = reorderMenuItems(
      menuItems,
      result.source.index,
      result.destination.index
    )
    setMenuItems(updatedMenuItems)
    handleUpdate(updatedMenuItems)
  }

  const handleSpecialNodeChange = e => {
    setEditItem()
    setSpecialNode(e.target.value)
    setAvailableNodes([])
    setSelectedNode({ node: '', subNode: '' })
    setMenuItems([])
    setEditedNode({
      title: '',
      link: '',
      orig_title: ''
    })
    setNewNode({
      title: '',
      link: ''
    })
    dispatch(resetMenu())
  }

  const handleParentNodeChange = e => {
    let node = e.target.value
    setEditItem()
    setMenuItems([])
    if (node !== '') {
      setSelectedNode({
        node: node.split('/')[0],
        subNode: node.split('/')[1]
      })
    }
  }

  const handleEdit = title => {
    setEditItem()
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
    if (menuItems.length === 0 || menuStore.menu === {}) return
    let updatedMenu = menuStore.menu
    let rootIndex
    let subMenu = {}
    if (
      selectedNode.node !== '' &&
      selectedNode.subNode !== '' &&
      selectedNode.subNode !== undefined
    ) {
      rootIndex = menuItems.findIndex(
        item => item.title === selectedNode.subNode
      )

      let nodeIndex
      let subNodeIndex

      for (let i = 0; i < updatedMenu.menu.length; i++) {
        let key = Object.keys(updatedMenu.menu[i])[0]
        if (key === selectedNode.node) {
          nodeIndex = i
          for (
            let j = 0;
            j < updatedMenu.menu[i][selectedNode.node].sub_menu.length;
            j++
          ) {
            let subKey = Object.keys(
              updatedMenu.menu[i][selectedNode.node].sub_menu[j]
            )[0]
            if (subKey === selectedNode.subNode) {
              subNodeIndex = j
            }
          }
        }
      }

      subMenu =
        updatedMenu.menu[nodeIndex][selectedNode.node].sub_menu[subNodeIndex][
          selectedNode.subNode
        ]
      subMenu.link = menuItems[rootIndex].link
    } else if (selectedNode.node !== '' && selectedNode.node !== undefined) {
      rootIndex = menuItems.findIndex(item => item.title === selectedNode.node)

      let nodeIndex

      for (let i = 0; i < updatedMenu.menu.length; i++) {
        let key = Object.keys(updatedMenu.menu[i])[0]
        if (key === selectedNode.node) {
          nodeIndex = i
        }
      }

      subMenu = updatedMenu.menu[nodeIndex][selectedNode.node]
      subMenu.link = menuItems[rootIndex].link
      subMenu.hidden = menuItems[rootIndex].hidden
    }

    let newObj = []

    for (var i = 0; i < menuItems.length; i++) {
      if (i === rootIndex) continue

      let subMenuIndex

      if (subMenu.sub_menu) {
        for (let j = 0; j < subMenu.sub_menu.length; j++) {
          let key = Object.keys(subMenu.sub_menu[j])[0]
          if (key == menuItems[i].orig_title) {
            subMenuIndex = j
            break
          }
        }
      }

      if (
        subMenu.sub_menu &&
        subMenuIndex !== undefined &&
        subMenu.sub_menu[subMenuIndex][menuItems[i].orig_title]
      ) {
        let obj = {}
        obj[menuItems[i].title] = {
          ...subMenu.sub_menu[subMenuIndex][menuItems[i].orig_title],
          link: menuItems[i].link
        }
        newObj.push(obj)
      } else {
        let obj = {}
        obj[menuItems[i].title] = { link: menuItems[i].link }
        newObj.push(obj)
      }
    }
    subMenu.sub_menu = newObj
    dispatch(
      updateMenu(menuStore.menu.id, updatedMenu.menu, status => {
        if (status === 200) generateToast('success', 'Menu updated')
        else generateToast('error', 'Menu updation failed')
      })
    )
  }

  useEffect(() => {
    dispatch(getAllMenus(() => {}))
  }, [])

  useEffect(() => {
    setAvailableNodes([])
    if (specialNode.id) {
      dispatch(getMenu(specialNode.id, () => {}))
    }
  }, [specialNode])

  useEffect(() => {
    if (menuStore) {
      if (menuStore.menu !== {} || menuStore.menu !== undefined) {
        let updatedMenu = menuStore.menu.menu
        let updatedNodes = []
        if (updatedMenu) {
          for (let i = 0; i < updatedMenu.length; i++) {
            const keys = Object.keys(updatedMenu[i])
            updatedNodes.push(keys[0])
            let subMenu = updatedMenu[i][keys[0]].sub_menu
            for (let j = 0; j < subMenu.length; j++) {
              const subKeys = Object.keys(subMenu[j])
              updatedNodes.push(`${keys[0]}/${subKeys[0]}`)
            }
            setAvailableNodes(updatedNodes)
          }
        }
      }
    }
  }, [menuStore])

  const handleIsHidden = e => {
    let updatedMenuItems = menuItems.map(item => {
      if (item.title === e.target.name) {
        return { ...item, hidden: e.target.checked ? 'True' : 'False' }
      }
      return item
    })
    setMenuItems(updatedMenuItems)
    handleUpdate(updatedMenuItems)
  }

  const handleViewItems = () => {
    let updatedItems = []
    let node = {}
    if (
      selectedNode.node !== '' &&
      selectedNode.subNode !== '' &&
      selectedNode.subNode !== undefined
    ) {
      let subMenu = menuStore.menu.menu.filter(item => {
        for (var key in item) {
          return key === selectedNode.node
        }
      })[0][selectedNode.node].sub_menu

      node = subMenu.filter(item => {
        for (var key in item) {
          return key === selectedNode.subNode
        }
      })[0][selectedNode.subNode]

      updatedItems.push({
        title: selectedNode.subNode,
        link: node.link,
        orig_title: selectedNode.subNode
      })
    } else if (selectedNode.node !== '') {
      node = menuStore.menu.menu.filter(item => {
        for (var key in item) {
          return key === selectedNode.node
        }
      })[0][selectedNode.node]

      updatedItems.push({
        title: selectedNode.node,
        link: node.link,
        orig_title: selectedNode.node,
        hidden: node.hidden
      })
    }

    if (node.sub_menu) {
      for (let i = 0; i < node.sub_menu.length; i++) {
        const keys = Object.keys(node.sub_menu[i])
        let key = keys[0]
        let link = node.sub_menu[i][key].link
        updatedItems.push({ title: key, link: link, orig_title: key })
      }
    }
    setMenuItems(updatedItems)
  }

  const renderMenuItems = props => {
    return (
      <Box className={classes.menuItems}>
        <Grid direction='column' spacing={2}>
          <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId='droppable'>
              {(provided, snapshot) => (
                <div {...provided.droppableProps} ref={provided.innerRef}>
                  {menuItems.map((item, index) => (
                    <Draggable
                      key={item.title}
                      draggableId={item.title}
                      index={index}
                    >
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                        >
                          <MenuItemDraggable
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            item={item}
                            index={index}
                            editedNode={editedNode}
                            setEditedNode={setEditedNode}
                            handleSave={handleSave}
                            handleEdit={handleEdit}
                            handleDelete={handleDelete}
                            handleIsHidden={handleIsHidden}
                            editItem={editItem}
                            selectedNode={selectedNode}
                          />
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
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
            {options.map((item, index) => {
              return (
                <MenuItem key={index} value={item}>
                  {options === menuStore.availableMenus ? item.folder : item}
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
        menuStore.availableMenus,
        specialNode.folder,
        handleSpecialNodeChange
      )}
      {renderSelect(
        'Select the parent node to modify: ',
        availableNodes,
        selectedNode.subNode === undefined || selectedNode.subNode === ''
          ? `${selectedNode.node}`
          : `${selectedNode.node}/${selectedNode.subNode}`,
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
