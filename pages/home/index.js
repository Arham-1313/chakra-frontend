import SidebarLayout from '../../layouts/SidebarLayout'
import { Box, Button, SvgIcon, Typography, Grid } from '@material-ui/core'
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
import { getHomepageNode } from '../../redux/actions/Home'
import Loader from '../../src/components/common/Loader'
import {
  StyledTypographyIndigo,
  StyledTypographyLight,
  StyledTypographyPewterBlue
} from '../../styles/typography.module.css'
import { StyledButton } from '../../styles/button.module.css'
import Router from 'next/router'
import AddPageModal from '../../src/components/AddPageModal'

export default function Home () {
  const classes = useStyles()

  const dispatch = useDispatch()
  const nodeData = useSelector(state => state.home)

  const [nodes, setNodes] = useState([])
  const [specialNodes, setSpecialNodes] = useState([])

  const callback = res => {
    if (res !== 200) console.log(res)
  }

  useEffect(() => {
    dispatch(getHomepageNode(callback))
    if (nodeData.data[nodeData.activeSpecialNode]) {
      setSpecialNodes(
        nodeData.data[nodeData.activeSpecialNode].special_leaf_nodes
      )
      setNodes(nodeData.data[nodeData.activeSpecialNode].nodes)
    }
  }, [nodeData.activeSpecialNode])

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
              onClick={() => {
                Router.push(`/edit/${page.id}`)
              }}
            />
            <ViewIcon
              onClick={() => {
                Router.push(`/preview/${page.id}`)
              }}
            />
            {page.can_duplicate && <DuplicateIcon />}
            <SettingIcon
              onClick={() => {
                Router.push(`/manage/${page.id}`)
              }}
            />
          </Box>
        </Grid>
      </Grid>
    )
  }

  return (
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
    </SidebarLayout>
  )
}
