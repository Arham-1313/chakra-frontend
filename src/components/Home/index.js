import React, { useEffect, useState } from 'react'
import { alpha, withStyles } from '@material-ui/core/styles'
import TreeView from '@material-ui/lab/TreeView'
import TreeItem from '@material-ui/lab/TreeItem'
import { useDispatch, useSelector } from 'react-redux'
import { Box, Typography, Grid, Tooltip } from '@material-ui/core'
import AddPageModal from './AddPageModal'
import InsertLinkIcon from '@material-ui/icons/InsertLink'

import ExpandIcon from '../../../public/assets/icons/expand.svg'
import CollapseIcon from '../../../public/assets/icons/collapse.svg'
import { addNodeData, setNodeData } from '../../../redux/actions/Home'
import {
  StyledTypographyPewterBlue,
  StyledTypographyIndigo,
} from '../../../styles/typography.module.css'
import { useStyles } from './index.module.css'

import { colors } from '../../../styles/colors.module.css'

import EditIcon from '../../../public/assets/icons/edit.svg'
import ViewIcon from '../../../public/assets/icons/view.svg'
import SettingIcon from '../../../public/assets/icons/setting.svg'
import DuplicatePageModal from './duplicate'
import Link from 'next/link'
import NewNodeModal from './NewNodeModal'
import { PublishAllModal } from './PublishAllModal'
import StaticNodeModal from './StaticFolderModal'

const NodeLabel = props => {
  const classes = useStyles()

  return (
    <Grid container key={props.folder.id} className={classes.pageFlex}>
      <Grid item xs={5}>
        <StyledTypographyIndigo style={{ fontSize: '0.95rem' }}>
          {props.folder.folder_name}
        </StyledTypographyIndigo>
      </Grid>
      <Grid item xs={7}></Grid>
    </Grid>
  )
}

const PageLabel = props => {
  const classes = useStyles()
  const [isCopied, setIsCopied] = useState('')

  const handleCopyToClipboard = text => {
    try {
      var input = document.createElement('textarea')
      input.innerHTML = text
      document.body.appendChild(input)
      input.select()
      var result = document.execCommand('copy')
      document.body.removeChild(input)
      setIsCopied(text)
      setTimeout(() => {
        setIsCopied('')
      }, 1500)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <Grid container key={props.page.id} className={classes.pageFlex}>
      <Grid item xs={5}>
        <StyledTypographyPewterBlue style={{ fontSize: '0.95rem' }}>
          {props.page.title}
        </StyledTypographyPewterBlue>
      </Grid>
      <Grid item xs={3}>
        {props.page.status === 'draft' && (
          <Typography
            style={{
              background: 'rgb(255, 199, 0, 0.25)',
              color: colors.yellowDraftColor,
            }}
            className={classes.statusInfo}
          >
            {props.page.status}
          </Typography>
        )}
        {props.page.status === 'published' && (
          <Typography
            style={{
              background: 'rgb(95, 251, 41, 0.25)',
              color: colors.greenCompletedColor,
            }}
            className={classes.statusInfo}
          >
            {props.page.status}
          </Typography>
        )}
      </Grid>
      <Grid item xs={4}>
        <Box className={classes.iconFlex}>
          {isCopied === props.page.link
            ? 'Copied!'
            : props.page.link && (
              <Tooltip title='Copy'>
                <InsertLinkIcon
                  style={{ cursor: 'pointer' }}
                  onClick={e => {
                    handleCopyToClipboard(props.page.link)
                  }}
                />
              </Tooltip>
            )}

          <Tooltip title='Edit'>
            <Link href={`/edit/${props.page.id}`}>
              <a>
                <EditIcon />
              </a>
            </Link>
          </Tooltip>

          <Tooltip title='Preview'>
            <Link href={`/preview/${props.page.id}`}>
              <a>
                <ViewIcon />
              </a>
            </Link>
          </Tooltip>

          {props.page.can_duplicate && (
            <Tooltip title='Duplicate'>
              <a>
                <DuplicatePageModal page={props.page} />
              </a>
            </Tooltip>
          )}

          <Tooltip title='Manage'>
            <Link href={`/manage/${props.page.id}`}>
              <a>
                <SettingIcon />
              </a>
            </Link>
          </Tooltip>
        </Box>
      </Grid>
    </Grid>
  )
}

const StyledTreeItem = withStyles(theme => ({
  iconContainer: {
    '& .close': {
      opacity: 0.3,
    },
  },
  group: {
    marginLeft: 7,
    paddingLeft: 18,
    borderLeft: `1px dashed ${alpha(theme.palette.text.primary, 0.4)}`,
  },
}))(props => <TreeItem {...props} />)

export default function Home() {
  const loginStore = useSelector(state => state.login)
  const classes = useStyles()
  const dispatch = useDispatch()
  const homeStore = useSelector(state => state.home)

  useEffect(() => {
    if (
      homeStore.activeNodeId !== null &&
      homeStore.activeNodeId !== undefined &&
      homeStore.activeNodeData === null
    ) {
      dispatch(setNodeData(homeStore.activeNodeId, status => { }))
    }
  }, [dispatch, homeStore])

  const renderTree = node => {
    return (
      <StyledTreeItem
        key={node.id}
        nodeId={`f${node.id}`}
        label={<NodeLabel folder={node} />}
        onClick={e => {
          dispatch(addNodeData(node.id, () => { }))
        }}
      >
        {node.folders &&
          Object.keys(node.folders).length > 0 &&
          Object.values(node.folders).map(childNode => renderTree(childNode))}
        {node.pages &&
          node.pages.map(page => (
            <StyledTreeItem
              key={page.id + 10000}
              nodeId={`p${page.id}`}
              label={<PageLabel page={page} />}
            ></StyledTreeItem>
          ))}
      </StyledTreeItem>
    )
  }

  return (
    <>
      <Box className={classes.headerFlex}>
        <StyledTypographyIndigo>
          Craft and maintain the website pages!
        </StyledTypographyIndigo>
        <Box display={'flex'}>
          {loginStore.user && loginStore.user.is_chakra_admin ? (
            <NewNodeModal />
          ) : null}
          {loginStore.user && loginStore.user.is_chakra_admin ? (
            <StaticNodeModal />
          ) : null}
          <AddPageModal />
          <PublishAllModal />
        </Box>
      </Box>
      <TreeView
        className={classes.root}
        defaultExpanded={['1']}
        defaultCollapseIcon={<CollapseIcon />}
        defaultExpandIcon={<ExpandIcon />}
      >
        {homeStore.activeNodeData && renderTree(homeStore.activeNodeData)}
      </TreeView>
    </>
  )
}
