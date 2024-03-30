import React, { useEffect, useState } from 'react'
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
import { addNodeData, setNodeData, setActiveNode, resetActiveNode } from '../../../redux/actions/Home'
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

export default function Home({ pid }) {
  const loginStore = useSelector(state => state.login)
  const [open, setOpen] = React.useState(false);
  const anchorRef = React.useRef(null);
  const [selectedNode, setSelectedNode] = React.useState("");
  const [expandedNodes, setExpandedNodes] = React.useState([]);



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
    if (pid !== undefined) {
      dispatch(
        setActiveNode(pid, status => {
          if (status === 200) {
            dispatch(setNodeData(pid, ({ status, data }) => {
              if (status === 200) {
                const folders = data.folders
                for (const key in folders) {
                  dispatch(addNodeData(folders[key].id, ({ status, data }) => { dispatchCallback(status, data) }))
                }
                const dispatchCallback = (status, data) => {
                  if (status === 200) {
                    const folders = data.folders
                    for (const key in folders) {
                      dispatch(addNodeData(folders[key].id, ({ status, data }) => { dispatchCallback(status, data) }))
                    }
                  }
                }
                const openNodes = getOpenNodes();
                setExpandedNodes(openNodes)
              }
            }))
          }
        })
      )
    }
    else {
      dispatch(resetActiveNode(() => { }))
    }
  }, [pid, dispatch])

  React.useEffect(() => {
    if (prevOpen.current === true && open === false) {
      anchorRef.current.focus();
    }

    prevOpen.current = open;
  }, [open]);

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

  const setOpenNodes = nodeIds => {
    localStorage.setItem('openNodes', JSON.stringify(nodeIds));
    setExpandedNodes(nodeIds)
  }

  const getOpenNodes = () => {
    let defaultNodes = [];
    if (localStorage.getItem('openNodes'))
      defaultNodes = JSON.parse(localStorage.getItem('openNodes'));
    return defaultNodes;
  }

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
        onNodeToggle={(event, nodeIds) => { setOpenNodes(nodeIds) }}
        expanded={expandedNodes}
        selected={selectedNode}
      >
        {homeStore.activeNodeData && renderTree(homeStore.activeNodeData)}
      </TreeView>
    </div>
  )
}
