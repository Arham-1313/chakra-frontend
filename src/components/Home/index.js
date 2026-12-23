import React, { useState } from 'react'
import { alpha, withStyles } from '@material-ui/core/styles'
import TreeView from '@material-ui/lab/TreeView'
import TreeItem from '@material-ui/lab/TreeItem'
import MenuList from '@material-ui/core/MenuList'
import Popper from '@material-ui/core/Popper'
import Grow from '@material-ui/core/Grow';
import Paper from '@material-ui/core/Paper'
import ClickAwayListener from '@material-ui/core/ClickAwayListener'
import Button from '@material-ui/core/Button'
import { Box, Typography, Grid, Tooltip } from '@material-ui/core'

import AddPageModal from './AddPageModal'
import ExpandIcon from '../../../public/assets/icons/expand.svg'
import CollapseIcon from '../../../public/assets/icons/collapse.svg'
import InsertLinkIcon from '@material-ui/icons/InsertLink'
import { fetchNode, setActiveNode } from '../../../redux/actions/Home'
import { NODE_ERROR } from '../../../redux/reducers/Home'
import {
  StyledTypographyPewterBlue,
  StyledTypographyIndigo,
} from '../../../styles/typography.module.css'
import { useStyles } from './index.module.css'
import { useDispatch, useSelector } from 'react-redux'

import { colors } from '../../../styles/colors.module.css'

import EditIcon from '../../../public/assets/icons/edit.svg'
import ViewIcon from '../../../public/assets/icons/view.svg'
import SettingIcon from '../../../public/assets/icons/setting.svg'
import DuplicatePageModal from './duplicate'
import Link from 'next/link'
import NewNodeModal from './NewNodeModal'
import { PublishAllModal } from './PublishAllModal'
import StaticNodeModal from './StaticFolderModal'
import IconControl from '../common/IconControl'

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
  const [isCopied, setIsCopied] = useState(false)

  const handleCopyToClipboard = async text => {
    try {
      await navigator.clipboard.writeText(text)
      setIsCopied(true)
      setTimeout(() => {
        setIsCopied(false)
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
          {props.page.link && (
            <Tooltip title='Copy'>
              <IconControl
                label={`Copy link to ${props.page.title}`}
                className={classes.copyLink}
                onClick={e => {
                  // Otherwise the row takes the click too, and the focus with it.
                  e.stopPropagation()
                  handleCopyToClipboard(props.page.link)
                }}
              >
                {isCopied ? 'Copied!' : <InsertLinkIcon />}
              </IconControl>
            </Tooltip>
          )}
          <span role='status' className={classes.visuallyHidden}>
            {isCopied ? 'Link copied' : ''}
          </span>

          <Tooltip title='Edit'>
            <Link href={`/edit/${props.page.id}`}>
              <EditIcon />
            </Link>
          </Tooltip>

          <Tooltip title='Preview'>
            <Link href={`/preview/${props.page.id}`}>
              <ViewIcon />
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
              <SettingIcon />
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

const folderNodeId = id => `f${id}`

const readOpenNodes = () => JSON.parse(localStorage.getItem('openNodes') || '[]')

export default function Home({ pid }) {
  const loginStore = useSelector(state => state.login)
  const [open, setOpen] = React.useState(false);
  const anchorRef = React.useRef(null);
  const [selectedNode, setSelectedNode] = React.useState("");
  const [expandedNodes, setExpandedNodes] = React.useState([]);

  const classes = useStyles()
  const dispatch = useDispatch()
  const nodes = useSelector(state => state.home.nodes)

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event) => {
    if (anchorRef.current && !anchorRef.current.contains(event.target)) {
      return;
    }

    setOpen(false);
  };

  const prevOpen = React.useRef(open);

  React.useEffect(() => {
    dispatch(setActiveNode(pid ?? null, () => { }))
    if (pid !== undefined) {
      dispatch(fetchNode(pid))
      setExpandedNodes([...new Set([folderNodeId(pid), ...readOpenNodes()])])
    }
  }, [pid, dispatch])

  // Folders restored as expanded from localStorage load once every ancestor is expanded too.
  React.useEffect(() => {
    const missing = []
    const visit = id => {
      if (!expandedNodes.includes(folderNodeId(id))) return
      const node = nodes[id]
      if (node === undefined) missing.push(id)
      else if (typeof node === 'object') node.folders.forEach(child => visit(child.id))
    }
    if (pid !== undefined) visit(pid)
    missing.forEach(id => dispatch(fetchNode(id)))
  }, [pid, nodes, expandedNodes, dispatch])

  React.useEffect(() => {
    if (prevOpen.current === true && open === false) {
      anchorRef.current.focus();
    }

    prevOpen.current = open;
  }, [open]);

  const renderFolderChildren = folder => {
    const node = nodes[folder.id]
    if (typeof node !== 'object') {
      return (
        <StyledTreeItem
          nodeId={`l${folder.id}`}
          label={
            <StyledTypographyPewterBlue style={{ fontSize: '0.95rem' }}>
              {node === NODE_ERROR ? 'Could not load this folder' : 'Loading...'}
            </StyledTypographyPewterBlue>
          }
        />
      )
    }
    return [
      ...node.folders.map(renderTree),
      ...node.pages.map(page => (
        <StyledTreeItem
          key={page.id + 10000}
          nodeId={`p${page.id}`}
          label={<PageLabel page={page} />}
        ></StyledTreeItem>
      )),
    ]
  }

  const renderTree = folder => {
    return (
      <StyledTreeItem
        key={folder.id}
        nodeId={folderNodeId(folder.id)}
        label={<NodeLabel folder={folder} />}
      >
        {renderFolderChildren(folder)}
      </StyledTreeItem>
    )
  }

  const handleNodeToggle = nodeIds => {
    nodeIds
      .filter(id => id.startsWith('f') && !expandedNodes.includes(id))
      .forEach(id => dispatch(fetchNode(id.slice(1))))
    localStorage.setItem('openNodes', JSON.stringify(nodeIds));
    setExpandedNodes(nodeIds)
  }

  const root = nodes[pid]

  return (
    <div style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Box className={classes.headerFlex}>
        <StyledTypographyIndigo>
          Craft and maintain the website pages!
        </StyledTypographyIndigo>
        <Box display={'flex'}>
          <Button
            ref={anchorRef}
            aria-controls={open ? 'menu-list-grow' : undefined}
            aria-haspopup="true"
            onClick={handleToggle}
            variant='contained'
            className={classes.addBtn}
          >
            Add
          </Button>
          <Popper open={open} anchorEl={anchorRef.current} role={undefined} transition disablePortal style={{ zIndex: 1000 }}>
            {({ TransitionProps, placement }) => (
              <Grow
                {...TransitionProps}
                style={{ transformOrigin: placement === 'bottom' ? 'center top' : 'center bottom' }}
              >
                <Paper>
                  <ClickAwayListener onClickAway={handleClose}>
                    <MenuList autoFocusItem={open} id="menu-list-grow">
                      {loginStore.user && loginStore.user.is_chakra_admin ? (
                        <NewNodeModal selectedNode={selectedNode} />
                      ) : null}

                      {loginStore.user && loginStore.user.is_chakra_admin ? (
                        <StaticNodeModal selectedNode={selectedNode}></StaticNodeModal>
                      ) : null}

                      <AddPageModal selectedNode={selectedNode} />
                    </MenuList>
                  </ClickAwayListener>
                </Paper>
              </Grow>
            )}
          </Popper>
          <PublishAllModal selectedNode={selectedNode} />
        </Box>

      </Box>
      <TreeView
        className={classes.root}
        defaultCollapseIcon={<CollapseIcon />}
        defaultExpandIcon={<ExpandIcon />}
        onNodeSelect={(event, nodeId) => setSelectedNode(nodeId)}
        onNodeToggle={(event, nodeIds) => handleNodeToggle(nodeIds)}
        expanded={expandedNodes}
        selected={selectedNode}
      >
        {typeof root === 'object' && renderTree(root)}
      </TreeView>
    </div>
  )
}
