import SidebarLayout from '../../layouts/SidebarLayout'
import {
  Box,
  Typography,
  Grid,
  Dialog,
  IconButton,
  FormControl,
  InputLabel,
  TextField,
  CircularProgress
} from '@material-ui/core'
import CloseIcon from '@material-ui/icons/Close'
import MuiAccordion from '@material-ui/core/Accordion'
import MuiAccordionSummary from '@material-ui/core/AccordionSummary'
import MuiAccordionDetails from '@material-ui/core/AccordionDetails'
import EditIcon from '../../public/assets/icons/edit.svg'
import ViewIcon from '../..//public/assets/icons/view.svg'
import SettingIcon from '../../public/assets/icons/setting.svg'
import DuplicateIcon from '../../public/assets/icons/duplicate.svg'
import ArrowIcon from '../../public/assets/icons/arrow.svg'
import useStyles from './index.module.css'
import { colors } from '../../styles/colors.module.css'
import { useSelector, useDispatch } from 'react-redux'
import { useEffect, useState } from 'react'
import { createDuplicateNode, getHomepageNode } from '../../redux/actions/Home'
import Loader from '../../src/components/common/Loader'
import {
  StyledTypographyIndigo,
  StyledTypographyLight,
  StyledTypographyPewterBlue
} from '../../styles/typography.module.css'
import { StyledButton } from '../../styles/button.module.css'
import Router from 'next/router'
import AddPageModal from '../../src/components/AddPageModal'
import PromiseAction from '../../redux/actions/Login/promiseAction'

export default function Home () {
  const classes = useStyles()

  const dispatch = useDispatch()
  const nodeData = useSelector(state => state.home)

  const [nodes, setNodes] = useState([])
  const [specialNodes, setSpecialNodes] = useState([])
  const [duplicateNodeTitle, setDuplicateNodeTitle] = useState('')
  const [selectedPageId, setSelectedPageId] = useState()
  const [openDialog, setOpenDialog] = useState(false)

  const loginStore = useSelector(state => state.login)
  const loginUser = () => {
    dispatch(PromiseAction(null))
  }

  useEffect(() => {
    loginUser()
  }, [])

  useEffect(() => {
    if (loginStore.loggedIn === false) {
      Router.push('/login')
    }
  }, [loginStore])

  useEffect(() => {
    dispatch(getHomepageNode())
  }, [])

  useEffect(() => {
    if (nodeData.data[nodeData.activeSpecialNode]) {
      setSpecialNodes(
        nodeData.data[nodeData.activeSpecialNode].special_leaf_nodes
      )
      setNodes(nodeData.data[nodeData.activeSpecialNode].nodes)
    }
  }, [nodeData])

  const handleDuplicate = () => {
    if (duplicateNodeTitle !== '' && selectedPageId !== null) {
      dispatch(
        createDuplicateNode(selectedPageId, duplicateNodeTitle, () => {
          dispatch(getHomepageNode())
        })
      )
    }
    handleCloseDialog()
  }

  const handleOpenDialog = id => {
    setOpenDialog(true)
    setSelectedPageId(id)
  }

  const handleCloseDialog = () => {
    setOpenDialog(false)
    setSelectedPageId()
    setDuplicateNodeTitle('')
  }

  const renderAccordionDetail = page => {
    return (
      <Grid container key={page.id} className={classes.pageFlex}>
        <Grid item xs={5}>
          <StyledTypographyPewterBlue style={{ fontSize: '0.95rem' }}>
            {page.page}
          </StyledTypographyPewterBlue>
        </Grid>
        <Grid item xs={3}>
          {page.status === 'draft' && (
            <Typography
              style={{
                background: 'rgb(255, 199, 0, 0.25)',
                color: colors.yellowDraftColor
              }}
              className={classes.statusInfo}
            >
              {page.status}
            </Typography>
          )}
          {page.status === 'completed' && (
            <Typography
              style={{
                background: 'rgb(95, 251, 41, 0.25)',
                color: colors.greenCompletedColor
              }}
              className={classes.statusInfo}
            >
              {page.status}
            </Typography>
          )}
        </Grid>
        <Grid item xs={4}>
          <Box className={classes.iconFlex}>
            <EditIcon
              style={{ cursor: 'pointer' }}
              onClick={e => {
                // Open in a new Tab if ctrl + click is the event
                window.open(`/edit/${page.id}`, e.ctrlKey ? '_blank' : '_self')
              }}
            />
            <ViewIcon
              style={{ cursor: 'pointer' }}
              onClick={e => {
                window.open(
                  `/preview/${page.id}`,
                  e.ctrlKey ? '_blank' : '_self'
                )
              }}
            />
            {page.can_duplicate && (
              <DuplicateIcon
                style={{ cursor: 'pointer' }}
                onClick={() => handleOpenDialog(page.id)}
              />
            )}
            <SettingIcon
              style={{ cursor: 'pointer' }}
              onClick={e => {
                window.open(
                  `/manage/${page.id}`,
                  e.ctrlKey ? '_blank' : '_self'
                )
              }}
            />
          </Box>
        </Grid>
      </Grid>
    )
  }

  const renderDialog = () => {
    return (
      <Box>
        <Dialog open={openDialog} onClose={handleCloseDialog}>
          <Box className={classes.addpageContainer}>
            <Box className={classes.addpageForm} display='flex'>
              <Box display='flex' className={classes.headingClosebutton}>
                <Box>
                  <p className={classes.headingText}> Duplicate Page:</p>
                </Box>
                <Box>
                  <IconButton aria-label='delete' onClick={handleCloseDialog}>
                    <CloseIcon />
                  </IconButton>
                </Box>
              </Box>
              <Box display='flex' className={classes.formFields}>
                <FormControl
                  className={classes.textfieldControl}
                  variant='outlined'
                >
                  <InputLabel
                    shrink
                    htmlFor='textfield-input'
                    className={classes.textfieldLabel}
                  >
                    Page Title (File Name):
                  </InputLabel>
                  <TextField
                    className={classes.textfieldInput}
                    margin='dense'
                    size='small'
                    value={duplicateNodeTitle}
                    variant='outlined'
                    onChange={e => setDuplicateNodeTitle(e.currentTarget.value)}
                  />
                </FormControl>
              </Box>
              <StyledButton
                onClick={handleDuplicate}
                variant='contained'
                style={{ width: '12.5rem' }}
              >
                Create Duplicate Page
              </StyledButton>
            </Box>
          </Box>
        </Dialog>
      </Box>
    )
  }

  return loginStore.loggedIn === true ? (
    <SidebarLayout>
      <Box className={classes.homeContainer}>
        <Box className={classes.headerFlex}>
          <StyledTypographyIndigo>
            Craft and maintain the website pages!
          </StyledTypographyIndigo>
          <AddPageModal />
        </Box>
        <Box className={classes.accordionContainer}>
          {nodeData.isLoaded ? (
            <>
              {nodes &&
                nodes.map((node, index) => {
                  return (
                    <MuiAccordion className={classes.accordion} key={index}>
                      <MuiAccordionSummary
                        className={classes.accordionSummary}
                        expandIcon={<ArrowIcon />}
                        aria-controls='panel1a-content'
                        id='panel1a-header'
                      >
                        <StyledTypographyLight>
                          {node.parent_node}
                        </StyledTypographyLight>
                      </MuiAccordionSummary>
                      <MuiAccordionDetails className={classes.accordionDetails}>
                        {node.child_node &&
                          node.child_node.map(page =>
                            renderAccordionDetail(page)
                          )}
                      </MuiAccordionDetails>
                    </MuiAccordion>
                  )
                })}
              <MuiAccordion className={classes.accordion}>
                <MuiAccordionSummary
                  className={classes.accordionSummary}
                  expandIcon={<ArrowIcon />}
                  aria-controls='panel1a-content'
                  id='panel1a-header'
                >
                  <StyledTypographyLight>Pages</StyledTypographyLight>
                </MuiAccordionSummary>
                <MuiAccordionDetails className={classes.accordionDetails}>
                  {specialNodes &&
                    specialNodes.map((page, index) =>
                      renderAccordionDetail(page)
                    )}
                </MuiAccordionDetails>
              </MuiAccordion>
            </>
          ) : (
            <Loader open={!nodeData.isLoaded} handleClose={() => {}} />
          )}
        </Box>
      </Box>
      {renderDialog()}
    </SidebarLayout>
  ) : loginStore.loggedIn === undefined ? (
    <CircularProgress />
  ) : (
    <div></div>
  )
}
