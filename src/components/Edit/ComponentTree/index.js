import * as React from 'react'
import { useEffect } from 'react'
import 'react-sortable-tree/style.css'
import { useSelector, useDispatch } from 'react-redux'
import SortableTree from 'react-sortable-tree'
import { Divider, Box } from '@material-ui/core'
import AddSection from '../AddSection'
import {
  setActiveComponentId,
  setPageJson
} from '../../../../redux/actions/Edit'
import useStyles from './ComponentTree.module.css'
import DeleteIcon from '../../../../public/assets/icons/delete.svg'
import { StyledTypographyDark } from '../../../../styles/typography.module.css'
import {
  getTitle,
  getChildren,
  getActiveKeyword,
  blacklistChildren,
  blacklistFirstChild
} from './utils'

import {
  getActive,
  getComponentJson,
  deleteComponent
} from '../ChakraComponents/utils'

import CustomTheme from './sortable-tree-theme'

const deleteBlacklist = ['FirstContainer', 'SecondContainer', 'Content']

export default function ComponentTree (props) {
  const classes = useStyles()
  const editStore = useSelector(state => state.edit)
  const [data, setData] = React.useState([])
  const dispatch = useDispatch()

  const setComponentId = id => {
    dispatch(setActiveComponentId(id))
  }

  const onDelete = id => {
    const jsonCopy = { ...editStore.pageJson }
    deleteComponent(id, jsonCopy)
    dispatch(
      setPageJson(props.pageId, jsonCopy, res => {
        console.log(res)
      })
    )
  }

  const canDrag = ({ node }) => {
    if (node.label === 'TitleBox') {
      return false
    }
    if (
      node.label === 'FullWidthContainer' &&
      node.children.length > 0 &&
      node.children[0].label === 'TitleBox'
    ) {
      return false
    }
    return true
  }

  const canDrop = ({ node, nextTreeIndex, prevParent, nextParent }) => {
    if (node.label === 'TitleBox') {
      return false
    }
    if (
      node.label === 'FullWidthContainer' &&
      node.children.length > 0 &&
      node.children[0].label === 'TitleBox'
    ) {
      return false
    }
    if (nextParent === null) {
      if (prevParent === null && nextTreeIndex !== 0) {
        return true
      } else return false
    }
    const activeLabels = getActive(
      nextParent.label,
      getActiveKeyword(nextParent, editStore.pageJson)
    )
    if (node.label === 'FirstContainer' || node.label === 'SecondContainer') {
      return prevParent.label === nextParent.label
    }
    if (node.label === 'DescriptionCard') {
      return nextParent.label === 'DescriptionCardContainer'
    }
    if (node.label === 'NumberedCard') {
      return nextParent.label === 'NumberedCardContainer'
    }
    if (node.label === 'Tab') {
      return nextParent.label === 'TabContainer'
    }
    if (node.label === 'Item') {
      return (
        nextParent.label === 'ImageAccordion' ||
        nextParent.label === 'NormalAccordion'
      )
    }
    if (
      nextParent.label === 'ImageAccordion' ||
      nextParent.label === 'NormalAccordion'
    ) {
      return node.label === 'Item'
    }
    if (activeLabels === null || activeLabels === undefined) {
      return false
    }
    if (node.label === 'TabContainer' && node.type === 'primary') {
      return activeLabels.includes('PrimaryTab')
    }
    if (node.label === 'TabContainer' && node.type === 'secondary') {
      return activeLabels.includes('SecondaryTab')
    }
    return activeLabels.includes(node.label)
  }

  const onMoveNode = ({ treeData }) => {
    const newBodyChildren = generateJsonBack([...treeData])
    const newJson = editStore.pageJson
    if (newJson.children[1].children[0].label === 'Header') {
      newBodyChildren.unshift(newJson.children[1].children[0])
    }
    newBodyChildren.push({'label': 'Footer', 'innerText': ''})
    newJson.children[1].children = newBodyChildren
    dispatch(
      setPageJson(props.pageId, newJson, status => {
        if (status !== 200) console.log(status)
      })
    )
  }

  const generateJsonBack = nodes => {
    nodes = nodes?.map(node => {
      const componentJson = getComponentJson(editStore.pageJson, node.id)
      const a = { ...componentJson }
      if (!blacklistChildren.includes(node.label)) {
        a.children = []
        if (blacklistFirstChild.includes(node.label)) {
          a.children.push(componentJson.children[0])
        }
        a.children.push(...generateJsonBack(node.children))
      }
      return a
    })
    return nodes
  }
  const refactorTree = nodes => {
    nodes = nodes?.map(node => {
      return {
        ...node,
        title: getTitle(node),
        children: refactorTree(getChildren(node))
      }
    })
    return nodes
  }
  const setExpanded = nodes => {
    let exp = false
    nodes = nodes?.map(node => {
      const a = { ...node }
      if (node.id === editStore.activeComponentId) {
        a.expanded = true
        exp = true
      } else {
        const values = setExpanded(node.children)
        a.children = values[0]
        const newExp = values[1]
        if (newExp) {
          a.expanded = true
        }
        exp = exp || newExp
      }
      return a
    })
    return [nodes, exp]
  }
  useEffect(() => {}, [data])

  useEffect(() => {
    if (
      editStore.isLoaded === true &&
      Array.isArray(editStore.pageJson.children[1].children)
    ) {
      let tree = [...editStore.pageJson.children[1].children]
      tree = tree.slice(1, -1)
      tree = refactorTree(tree)
      if (editStore.activeComponentId > 0) {
        tree = setExpanded(tree)[0]
      }
      setData(tree)
    }
  }, [editStore.pageJson])

  return (
    <div className={classes.box}>
      <Box height='92%'>
        <StyledTypographyDark className={classes.heading}>
          Page Index
        </StyledTypographyDark>
        <Divider variant='middle' style={{ marginBottom: '3%' }} />
        <div style={{ height: '90%', overflowY: 'scroll' }}>
          <SortableTree
            theme={CustomTheme}
            treeData={[...data]}
            onChange={treeData => {
              setData([...treeData])
            }}
            generateNodeProps={({ node }) => ({
              onClick: () => {
                setComponentId(node.id)
              },
              buttons: [
                !deleteBlacklist.includes(node.label) && (
                  <DeleteIcon
                    key={node.id}
                    onClick={e => {
                      onDelete(node.id)
                    }}
                  />
                )
              ]
            })}
            className={classes.sortableTree}
            onMoveNode={onMoveNode}
            isVirtualized={false}
            getNodeKey={({ node }) => node.id}
            canDrop={canDrop}
            canDrag={canDrag}
          />
        </div>
      </Box>
      <AddSection pageId={props.pageId} />
    </div>
  )
}
