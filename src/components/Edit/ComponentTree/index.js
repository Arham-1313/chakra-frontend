import * as React from 'react'
import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { TreeView, TreeItem } from '@material-ui/lab'
import { SvgIcon, Divider, Box } from '@material-ui/core'
import { alpha, withStyles } from '@material-ui/core/styles'
import AddSection from '../AddSection'
import {
  setActiveComponentId,
  setPageJson
} from '../../../../redux/actions/Edit'
import useStyles from './ComponentTree.module.css'
import { StyledTypographyDark } from '../../../../styles/typography.module.css'
import DeleteIcon from '../../../../public/assets/icons/delete.svg'
import { deleteComponent } from '../CMSComponents/utils'

// TO DO: Add styling and redux
function MinusSquare (props) {
  return (
    <SvgIcon fontSize='inherit' style={{ width: 14, height: 14 }} {...props}>
      <path d='M22.047 22.074v0 0-20.147 0h-20.12v0 20.147 0h20.12zM22.047 24h-20.12q-.803 0-1.365-.562t-.562-1.365v-20.147q0-.776.562-1.351t1.365-.575h20.147q.776 0 1.351.575t.575 1.351v20.147q0 .803-.575 1.365t-1.378.562v0zM17.873 11.023h-11.826q-.375 0-.669.281t-.294.682v0q0 .401.294 .682t.669.281h11.826q.375 0 .669-.281t.294-.682v0q0-.401-.294-.682t-.669-.281z' />
    </SvgIcon>
  )
}

function PlusSquare (props) {
  return (
    <SvgIcon fontSize='inherit' style={{ width: 14, height: 14 }} {...props}>
      <path d='M22.047 22.074v0 0-20.147 0h-20.12v0 20.147 0h20.12zM22.047 24h-20.12q-.803 0-1.365-.562t-.562-1.365v-20.147q0-.776.562-1.351t1.365-.575h20.147q.776 0 1.351.575t.575 1.351v20.147q0 .803-.575 1.365t-1.378.562v0zM17.873 12.977h-4.923v4.896q0 .401-.281.682t-.682.281v0q-.375 0-.669-.281t-.294-.682v-4.896h-4.923q-.401 0-.682-.294t-.281-.669v0q0-.401.281-.682t.682-.281h4.923v-4.896q0-.401.294-.682t.669-.281v0q.401 0 .682.281t.281.682v4.896h4.923q.401 0 .682.281t.281.682v0q0 .375-.281.669t-.682.294z' />
    </SvgIcon>
  )
}

function CloseSquare (props) {
  return (
    <SvgIcon
      className='close'
      fontSize='inherit'
      style={{ width: 14, height: 14 }}
      {...props}
    >
      <path d='M17.485 17.512q-.281.281-.682.281t-.696-.268l-4.12-4.147-4.12 4.147q-.294.268-.696.268t-.682-.281-.281-.682.294-.669l4.12-4.147-4.12-4.147q-.294-.268-.294-.669t.281-.682.682-.281.696 .268l4.12 4.147 4.12-4.147q.294-.268.696-.268t.682.281 .281.669-.294.682l-4.12 4.147 4.12 4.147q.294.268 .294.669t-.281.682zM22.047 22.074v0 0-20.147 0h-20.12v0 20.147 0h20.12zM22.047 24h-20.12q-.803 0-1.365-.562t-.562-1.365v-20.147q0-.776.562-1.351t1.365-.575h20.147q.776 0 1.351.575t.575 1.351v20.147q0 .803-.575 1.365t-1.378.562v0z' />
    </SvgIcon>
  )
}

const whitelistChildren = [
  'DescriptionCard',
  'ImageDescCard',
  'NumberedCard',
  'QuoteCard',
  'ContactCard',
  'CompleteInfoCard',
  'FacultyCard',
  'IconCard',
  'SpotLightCard',
  'StatsCard',
  'TextCard',
  'ImageCard',
  'ListItem',
  'BulletedListItem',
  'EventItem',
  'TitleBar',
  'PublicationListItem'
]
const whitelistFirstChild = ['NormalAccordion', 'Item', 'ImageAccordion']
const StyledTreeItem = withStyles(theme => ({
  iconContainer: {
    '& .close': {
      opacity: 0.3
    }
  },
  group: {
    marginLeft: 7,
    paddingLeft: 18,
    borderLeft: `1px dashed ${alpha(theme.palette.text.primary, 0.4)}`
  }
}))(props => <TreeItem {...props} />)

const title = props => {
  let label = props.labelText
  if (props.labelText === 'Tab') {
    label = props.innerText
  } else if (props.children) {
    if (props.children[0]) {
      if (props.children[0].label === 'TypographyText') {
        label = props.children[0].innerText
      } else if (
        props.children[0].label === 'TitleBar' ||
        props.children[0].label === 'Info'
      ) {
        label = props.children[0].children[0].innerText
      } else if (props.children[0].label === 'Image') {
        if (props.children[1]) {
          if (props.children[1].label === 'TypographyText') {
            label = props.children[1].innerText
          } else if (
            props.children[1].label === 'TitleBar' ||
            props.children[1].label === 'Info'
          ) {
            label = props.children[1].children[0].innerText
          }
        }
      }
    }
  }
  label = label === '' ? props.labelText : label
  return <StyledTypographyDark>{label}</StyledTypographyDark>
}

const TreeLabel = props => {
  const classes = useStyles()
  return (
    <div className={classes.treeLabel}>
      {Array.isArray(props.children) === true && title(props)}
      {Array.isArray(props.children) === false && (
        <StyledTypographyDark>{props.labelText}</StyledTypographyDark>
      )}
      <DeleteIcon
        className={classes.deleteIcon}
        onClick={e => {
          props.onIconClick()
        }}
      />
    </div>
  )
}

export default function ComponentTree (props) {
  const classes = useStyles()
  const editStore = useSelector(state => state.edit)

  const dispatch = useDispatch()

  const setComponentId = (e, id) => {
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

  // Re Render the component every time the global pageJson updates
  useEffect(() => {}, [editStore.pageJson])

  const renderTree = nodes => (
    <StyledTreeItem
      key={nodes.id}
      nodeId={String(nodes.id)}
      label={
        <TreeLabel
          labelText={nodes.label}
          innerText={nodes.innerText}
          children={nodes.children}
          onIconClick={e => {
            onDelete(nodes.id)
          }}
        />
      }
      onClick={e => {
        setComponentId(e, nodes.id)
      }}
    >
      {!whitelistChildren.includes(nodes.label) && Array.isArray(nodes.children)
        ? nodes.children.map(
            (node, index) =>
              !(index === 0 && whitelistFirstChild.includes(nodes.label)) &&
              renderTree(node)
          )
        : null}
    </StyledTreeItem>
  )

  return (
    <div className={classes.box}>
      <Box className={classes.treeBox}>
        <StyledTypographyDark className={classes.heading}>
          Page Index
        </StyledTypographyDark>
        <Divider variant='middle' />
        <TreeView
          aria-label='customized'
          defaultCollapseIcon={<MinusSquare />}
          defaultExpanded={['root']}
          defaultExpandIcon={<PlusSquare />}
          defaultEndIcon={<CloseSquare />}
          style={{ paddingTop: '6%', paddingLeft: '2%' }}
        >
          {editStore.isLoaded === true &&
          Array.isArray(editStore.pageJson.children[1].children)
            ? editStore.pageJson.children[1].children.map(node =>
                renderTree(node)
              )
            : null}
        </TreeView>
      </Box>
      <AddSection pageId={props.pageId} />
    </div>
  )
}
