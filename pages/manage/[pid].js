import BasicLayout from '../../layouts/BasicLayout'
import {
  Box,
  Button,
  Grid,
  Typography,
} from '@material-ui/core'
import { useStyles } from '../../src/components/Manage/index.module.css'
import { colors } from '../../styles/colors.module.css'
import LeftArrowIcon from '../../public/assets/icons/leftArrow.svg'
import ActivityFeed from '../../src/components/Manage/ActivityFeed'
import FileManager from '../../src/components/Manage/FileManager'
import PageSEO from '../../src/components/Manage/PageSEO'
import PageAccess from '../../src/components/Manage/PageAccess'
import PromiseAction from '../../redux/actions/Login/promiseAction'
import PageAnalytics from '../../src/components/Manage/PageAnalytics'
import DeletePageModal from '../../src/components/Manage/DeletePageModal'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useRouter } from 'next/router'
import Router from 'next/router'
import {
  deletePage,
  getManagePageJson,
  getPageActivities,
  getPageFiles,
  getPageMaintainers,
  getShortURLS
} from '../../redux/actions/Manage'
import { getPageInfo } from '../../redux/actions/Common'
import Component404 from '../../src/components/common/Component404'
import LoadingComponent from '../../src/components/common/Loading'
import PageURL from '../../src/components/Manage/PageURl'
import PageFooter from '../../src/components/Manage/PageFooter'

export default function Home() {
  const classes = useStyles()
  const dispatch = useDispatch()
  const [pid, setPid] = useState(null)
  const router = useRouter()
  const pageInfo = useSelector(state => state.common.pageInfo)
  const [open, setOpen] = useState(false)
  const [errorFetching, setErrorFetching] = useState(false)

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
    const x = router.query
    const y = x.pid
    if (typeof y !== 'undefined') {
      setPid(y)
    }
  }, [router])

  useEffect(() => {
    if (pid !== null) {
      dispatch(getPageActivities(pid))
      dispatch(getShortURLS(pid))
      dispatch(getPageMaintainers(pid))
      dispatch(getPageFiles(pid))
      dispatch(getManagePageJson(pid, status => { }))
      dispatch(
        getPageInfo(pid, res => {
          if (res.status && res.status === 404) {
            setErrorFetching(true)
          }
        })
      )
    }
  }, [pid, dispatch])

  const handleClose = () => {
    setOpen(false)
  }

  return loginStore.loggedIn === true ? (
    <BasicLayout>
      {!errorFetching ? (
        <Box
          style={{ padding: '40px 50px' }}
          className={classes.manageContainer}
        >
          <Grid container>
            <Grid item xs={12}>
              <Box>
                <Box
                  display='flex'
                  justifyContent='space-between'
                  className={classes.headerFlex}
                >
                  <Box display='flex'>
                    <span className={classes.headerIcon}>
                      <LeftArrowIcon
                        onClick={() => {
                          router.back()
                        }}
                      />
                    </span>
                    {pageInfo && (
                      <Box display='flex' flexDirection='column'>
                        <Typography style={{ color: colors.ns8 }}>
                          Maintain {pageInfo.title} page <br />
                          <Typography
                            style={{ color: colors.ns6, fontSize: '0.875rem' }}
                          >
                            Page description here mentioning what exactly the
                            jist of the page is
                          </Typography>
                        </Typography>
                      </Box>
                    )}
                  </Box>
                  <Button
                    className={classes.headerButton}
                    variant='outlined'
                    onClick={() => {
                      setOpen(true)
                    }}
                  >
                    Delete Page
                  </Button>
                  <DeletePageModal
                    open={open}
                    onClose={handleClose}
                    pageId={pid}
                  />
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12}>
              <Grid container spacing={3}>
                <Grid item xs={7}>
                  <Box display='flex' flexDirection='column'>
                    {pid && <PageURL pid={pid} />}
                    <ActivityFeed />
                    {pid && <PageSEO pid={pid} />}
                    {pid && <PageFooter pid={pid} />}
                    {/* <PageAnalytics /> */}
                  </Box>
                </Grid>
                <Grid item xs={5} className={classes.gridItem}>
                  <FileManager pid={pid} />
                  <PageAccess />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>
      ) : (
        <Component404 />
      )}
    </BasicLayout>
  ) : loginStore.loggedIn === undefined ? (
    <LoadingComponent />
  ) : (
    <div></div>
  )
}
