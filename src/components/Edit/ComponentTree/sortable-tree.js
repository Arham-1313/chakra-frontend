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
import { StyledTypographyDark } from '../../../../styles/typography.module.css'
// import DeleteIcon from '../../../../public/assets/icons/delete.svg'
// import { deleteComponent } from '../CMSComponents/utils'
import {
  getTitle,
  getChildren,
  getActiveKeyword,
  whitelistChildren,
  whitelistFirstChild
} from './utils'

import { getActive, getComponentJson } from '../CMSComponents/utils'

export default function ComponentTree (props) {
  const classes = useStyles()
  const pageJson = useSelector(state => state.edit.pageJson)
  const isLoaded = useSelector(state => state.edit.isLoaded)

  const [data, setData] = React.useState([])
  const dispatch = useDispatch()

  const setComponentId = id => {
    dispatch(setActiveComponentId(id))
  }

  const canDrop = ({ node, prevParent, nextParent }) => {
    if (nextParent === null) {
      if (prevParent === null) return true
      else return false
    }
    const activeLabels = getActive(
      nextParent.label,
      getActiveKeyword(nextParent, pageJson)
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

  const onMoveNode = ({
    treeData
    // node,
    // nextParentNode,
    // prevPath,
    // prevTreeIndex,
    // nextPath,
    // nextTreeIndex
  }) => {
    const newBodyChildren = generateJsonBack([...treeData])
    const newJson = pageJson
    newJson.children[1].children = newBodyChildren
    dispatch(
      setPageJson(props.pageId, newJson, status => {
        if (status !== 200) console.log(status)
      })
    )
  }

  const generateJsonBack = nodes => {
    nodes = nodes?.map(node => {
      const componentJson = getComponentJson(pageJson, node.id)
      const a = { ...componentJson }
      if (!whitelistChildren.includes(node.label)) {
        a.children = []
        if (whitelistFirstChild.includes(node.label)) {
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

  useEffect(() => {
    if (isLoaded === true && Array.isArray(pageJson.children[1].children)) {
      let tree = [...pageJson.children[1].children]
      tree = refactorTree(tree)
      setData(tree)
    }
  }, [pageJson])

  return (
    <div className={classes.box}>
      <Box>
        <StyledTypographyDark className={classes.heading}>
          Page Index
        </StyledTypographyDark>
        <Divider variant='middle' />
        <div style={{ height: 578, overflowY: 'scroll' }}>
          <SortableTree
            treeData={[...data]}
            onChange={treeData => {
              setData([...treeData])
            }}
            generateNodeProps={({ node }) => ({
              onClick: () => {
                setComponentId(node.id)
              }
            })}
            onMoveNode={onMoveNode}
            isVirtualized={false}
            getNodeKey={({ node }) => node.id}
            canDrop={canDrop}
          />
        </div>
      </Box>
      <AddSection pageId={props.pageId} />
    </div>
  )
}
