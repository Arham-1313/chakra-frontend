import {
  AppBar,
  Box,
  Chip,
  FormControl,
  Input,
  InputLabel,
  MenuItem,
  Select,
  Tab,
  Tabs,
  TextField,
  Snackbar,
  Typography,
  Collapse,
} from '@material-ui/core'
import React, { useEffect, useState } from 'react'
import { useStyles } from './confman.module.css'
import CollapseIcon from '../../../public/assets/icons/collapse.svg'
import ExpandIcon from '../../../public/assets/icons/expand.svg'
import CircleIcon from '../../../public/assets/icons/circle.svg'
import {
  fetchData,
  approveSubdomain,
  denySubdomain,
  deleteSubdomain,
} from '../../../redux/actions/Confman/subdomainManagement'
import { useDispatch, useSelector } from 'react-redux'
import {
  StyledButton,
  StyledButtonGroup,
} from '../../../styles/button.module.css'
import { useToast } from '../../hooks/toastProvider'
import { status } from 'nprogress'
import { RejectModal } from './RejectModal'
import IconControl from '../common/IconControl'

// Shows or hides one of the lists of requests: 'pending', 'approved' or 'declined'.
const ListToggle = ({ list, open, onToggle }) => (
  <IconControl
    label={`${open ? 'Hide' : 'Show'} ${list} requests`}
    aria-expanded={open}
    aria-controls={`${list}-requests`}
    onClick={onToggle}
  >
    {open ? <CollapseIcon /> : <ExpandIcon />}
  </IconControl>
)

export default function SubdomainManagement() {
  const classes = useStyles()
  const dispatch = useDispatch()
  const subdomainData = useSelector((state) => state.confman.data)
  const [expandPending, setExpandPending] = useState(false)
  const [expandApproved, setExpandApproved] = useState(false)
  const [expandDeclined, setExpandDeclined] = useState(false)
  const [openRejectModal, setOpenRejectModal] = useState(false)
  const [objectID, setObjectID] = useState()

  const { generateToast } = useToast()

  const SUCCESS = 200
  const DELETE = 204

  useEffect(() => {
    dispatch(fetchData((status) => {}))
  }, [])

  const showToast = res => {
    switch (res.status) {
      case SUCCESS:
        dispatch(fetchData((status) => {}))
        generateToast('success', 'Subdomain ' + res.data.status)
        break
      case DELETE:
        dispatch(fetchData((status) => {}))
        generateToast('success', 'Subdomain request deleted')
        break
      default:
        generateToast('error', 'Request Failed')
        break
    }
  }

  const handleApprove = id => {
    dispatch(
      approveSubdomain(id, res => {
        showToast(res)
      })
    )
  }

  const handleDeny = (id, rejectionReason) => {
    const data = {
      rejection_reason: rejectionReason,
    }
    dispatch(
      denySubdomain(id, data, res => {
        showToast(res)
        handleCloseRejectModal()
      })
    )
  }
  const handleOpenRejectModal = id => {
    setObjectID(id)
    setOpenRejectModal(true)
  }
  const handleCloseRejectModal = () => {
    setOpenRejectModal(false)
  }

  const handleDelete = id => {
    dispatch(
      deleteSubdomain(id, res => {
        showToast(res)
      })
    )
  }

  return (
    <Box>
      <Typography className={classes.subdomain}>Sub-domain requests</Typography>

      <Box>
        <Box className={classes.statusBox}>
          <div>
            <span>
              <ListToggle
                list='pending'
                open={expandPending}
                onToggle={() => setExpandPending(open => !open)}
              />
            </span>
            <span className={classes.status}>Pending</span>
            <span className={classes.dash}>-</span>
            <span className={classes.circleIcon}>
              <span className={classes.count}>
                {
                  subdomainData.filter(
                    (obj) => obj.approval_status == 'Pending'
                  ).length
                }
              </span>
              <CircleIcon />
            </span>
          </div>
        </Box>
        <Collapse in={expandPending} id='pending-requests'>
          <div>
            {subdomainData &&
              subdomainData.map(
                (obj) =>
                  obj.approval_status == 'Pending' && (
                    <Box className={classes.request} key={obj.id}>
                      <Box>
                        <span className={classes.requestUser}>
                          {obj.user_name}
                        </span>
                        <span>&nbsp;wants to create sub-domain</span>
                        <span className={classes.requestDomain}>
                          &nbsp;{obj.sub_domain}
                        </span>
                      </Box>
                      <StyledButtonGroup className={classes.button}>
                        <StyledButton
                          variant='outlined'
                          className={classes.outlinedButton}
                          onClick={() => handleOpenRejectModal(obj.id)}
                        >
                          Deny
                        </StyledButton>
                        <StyledButton
                          variant='contained'
                          className={classes.containedButton}
                          onClick={() => handleApprove(obj.id)}
                        >
                          Allow
                        </StyledButton>
                      </StyledButtonGroup>
                    </Box>
                  )
              )}
          </div>
        </Collapse>
      </Box>

      <Box>
        <Box className={classes.statusBox}>
          <div>
            <span>
              <ListToggle
                list='approved'
                open={expandApproved}
                onToggle={() => setExpandApproved(open => !open)}
              />
            </span>
            <span className={classes.status}>Approved</span>
            <span className={classes.dash}>-</span>
            <span className={classes.circleIcon}>
              <span className={classes.count}>
                {
                  subdomainData.filter(
                    (obj) => obj.approval_status == 'Approved'
                  ).length
                }
              </span>
              <CircleIcon />
            </span>
          </div>
        </Box>
        <Collapse in={expandApproved} id='approved-requests'>
          <div>
            {subdomainData &&
              subdomainData.map(
                (obj) =>
                  obj.approval_status == 'Approved' && (
                    <Box className={classes.request} key={obj.id}>
                      <Box>
                        <span className={classes.requestDomain}>
                          {obj.sub_domain}
                        </span>
                        <span>&nbsp;was created through</span>
                        <span className={classes.requestUser}>
                          &nbsp;{obj.user_name}
                        </span>
                      </Box>
                      <StyledButtonGroup className={classes.button}>
                        <StyledButton
                          variant='outlined'
                          className={classes.outlinedButton}
                          onClick={() => handleDelete(obj.id)}
                        >
                          Delete
                        </StyledButton>
                      </StyledButtonGroup>
                    </Box>
                  )
              )}
          </div>
        </Collapse>
      </Box>

      <Box>
        <Box className={classes.statusBox}>
          <div>
            <span>
              <ListToggle
                list='declined'
                open={expandDeclined}
                onToggle={() => setExpandDeclined(open => !open)}
              />
            </span>
            <span className={classes.status}>Declined</span>
            <span className={classes.dash}>-</span>
            <span className={classes.circleIcon}>
              <span className={classes.count}>
                {subdomainData &&
                  subdomainData.filter(
                    (obj) => obj.approval_status == 'Declined'
                  ).length}
              </span>
              <CircleIcon />
            </span>
          </div>
        </Box>
        <Collapse in={expandDeclined} id='declined-requests'>
          <div>
            {subdomainData &&
              subdomainData.map(
                (obj) =>
                  obj.approval_status == 'Declined' && (
                    <Box className={classes.request} key={obj.id}>
                      <Box>
                        <span>Request to create </span>
                        <span className={classes.requestDomain}>
                          {obj.sub_domain}
                        </span>
                        <span>&nbsp;by </span>
                        <span className={classes.requestUser}>
                          {obj.user_name}
                        </span>
                        <span>&nbsp;was denied.</span>
                      </Box>
                      <StyledButtonGroup className={classes.button}>
                        <StyledButton
                          variant='outlined'
                          className={classes.outlinedButton}
                          onClick={() => handleDelete(obj.id)}
                        >
                          Remove
                        </StyledButton>
                        <StyledButton
                          variant='contained'
                          className={classes.containedButton}
                          onClick={() => handleApprove(obj.id)}
                        >
                          Allow
                        </StyledButton>
                      </StyledButtonGroup>
                    </Box>
                  )
              )}
          </div>
        </Collapse>
      </Box>
      <RejectModal
        open={openRejectModal}
        onClose={handleCloseRejectModal}
        objectID={objectID}
        onReject={handleDeny}
      />
    </Box>
  )
}
