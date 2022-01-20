import { Box, Typography } from '@material-ui/core'
import MuiAccordion from '@material-ui/core/Accordion'
import MuiAccordionSummary from '@material-ui/core/AccordionSummary'
import MuiAccordionDetails from '@material-ui/core/AccordionDetails'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Divider from '@material-ui/core/Divider'
import useStyles from './index.module.css'
import ArrowIcon from '../../../../public/assets/icons/arrow.svg'
import { StyledTypographyLight } from '../../../../styles/typography.module.css'
import DeleteIcon from '../../../../public/assets/icons/delete.svg'
import {
  deletePermission,
  resetPermissions
} from '../../../../redux/actions/Home/Permissions'

export default function ViewPermission ({
  specialNode,
  parentNode,
  page,
  folder,
  tabIndex
}) {
  const classes = useStyles()

  const dispatch = useDispatch()
  const nodeData = useSelector(state => state.home)

  const [pageMaintainer, setPageMaintainer] = useState([])
  const [nodeMaintainer, setNodeMaintainer] = useState([])
  const [specialNodeMaintainer, setSpecialNodeMaintainer] = useState([])
  const [joshMaintainer, setJoshMaintainer] = useState([])

  useEffect(() => {
    if (nodeData.permissions) {
      let updatedPageMaintainer = nodeData.permissions.filter(data => {
        return data.role === 'pag'
      })
      setPageMaintainer(updatedPageMaintainer)

      let updatedNodeMaintainer = nodeData.permissions.filter(data => {
        return data.content_object.folder_name === parentNode.folder_name
      })
      setNodeMaintainer(updatedNodeMaintainer)

      if (specialNode !== parentNode) {
        let updatedSpecialNodeMaintainer = nodeData.permissions.filter(data => {
          return data.content_object.folder_name === specialNode.folder_name
        })
        setSpecialNodeMaintainer(updatedSpecialNodeMaintainer)
      }

      let updatedJoshMaintainer = nodeData.permissions.filter(data => {
        return data.role === 'jos'
      })
      setJoshMaintainer(updatedJoshMaintainer)
    }
  }, [nodeData])

  useEffect(() => {
    setSpecialNodeMaintainer([])
    setPageMaintainer([])
    setNodeMaintainer([])
    dispatch(resetPermissions())
  }, [specialNode, parentNode, page])

  const handleDeleteUser = (user, pk, type, id) => {
    let data = {
      users_pk: [user.id],
      role: type,
      pk: [pk]
    }
    dispatch(deletePermission(data, id))
  }

  const renderAccordionDetail = (user, pk, type, id) => {
    return (
      <Box className={classes.userDetail}>
        <Typography>{user.full_name}</Typography>
        <DeleteIcon
          onClick={() => handleDeleteUser(user, pk, type, id)}
          style={{ cursor: 'pointer' }}
        />
      </Box>
    )
  }

  return (
    <>
      <Divider style={{ marginTop: '20px' }} />
      <Box className={classes.viewPermission}>
        {tabIndex === 0 ? (
          <>
            {specialNodeMaintainer.length > 0 && (
              <MuiAccordion className={classes.accordion}>
                <MuiAccordionSummary
                  className={classes.accordionSummary}
                  expandIcon={<ArrowIcon />}
                  aria-controls='panel1a-content'
                  id='panel1a-header'
                >
                  <StyledTypographyLight>
                    {specialNode.folder_name}
                  </StyledTypographyLight>
                </MuiAccordionSummary>
                <MuiAccordionDetails className={classes.accordionDetails}>
                  {specialNodeMaintainer.map(maintainer =>
                    renderAccordionDetail(
                      maintainer.user,
                      specialNode.id,
                      'nod',
                      maintainer.id
                    )
                  )}
                </MuiAccordionDetails>
              </MuiAccordion>
            )}
            {nodeMaintainer.length > 0 && (
              <MuiAccordion className={classes.accordion}>
                <MuiAccordionSummary
                  className={classes.accordionSummary}
                  expandIcon={<ArrowIcon />}
                  aria-controls='panel1a-content'
                  id='panel1a-header'
                >
                  <StyledTypographyLight>
                    {parentNode.folder_name}
                  </StyledTypographyLight>
                </MuiAccordionSummary>
                <MuiAccordionDetails className={classes.accordionDetails}>
                  {nodeMaintainer.map(maintainer =>
                    renderAccordionDetail(
                      maintainer.user,
                      parentNode.id,
                      'nod',
                      maintainer.id
                    )
                  )}
                </MuiAccordionDetails>
              </MuiAccordion>
            )}
            {pageMaintainer.length > 0 && (
              <MuiAccordion className={classes.accordion}>
                <MuiAccordionSummary
                  className={classes.accordionSummary}
                  expandIcon={<ArrowIcon />}
                  aria-controls='panel1a-content'
                  id='panel1a-header'
                >
                  <StyledTypographyLight>{page.title}</StyledTypographyLight>
                </MuiAccordionSummary>
                <MuiAccordionDetails className={classes.accordionDetails}>
                  {pageMaintainer.map(maintainer =>
                    renderAccordionDetail(
                      maintainer.user,
                      page.id,
                      'pag',
                      maintainer.id
                    )
                  )}
                </MuiAccordionDetails>
              </MuiAccordion>
            )}
          </>
        ) : (
          <>
            {joshMaintainer.length > 0 && (
              <MuiAccordionDetails
                style={{ paddingTop: '20px' }}
                className={classes.accordionDetails}
              >
                {joshMaintainer.map(maintainer =>
                  renderAccordionDetail(
                    maintainer.user,
                    folder.id,
                    maintainer.role,
                    maintainer.id
                  )
                )}
              </MuiAccordionDetails>
            )}
          </>
        )}
      </Box>
    </>
  )
}
