import Grid from '@material-ui/core/Grid'
import EditForm from './ChakraComponents'
import ComponentTree from './ComponentTree'
import PublishBar from './PublishBar'
import { getEnglishPageJson, getPageJson } from '../../../redux/actions/Edit'
import useStyles from './Edit.module.css'
import { useSelector, useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { Box } from '@material-ui/core'
import Loader from '../common/Loader'

const hasLinkedSheet = component =>
  (component?.label === 'Table' && Boolean(component.src)) ||
  (component?.children || []).some(hasLinkedSheet)

export default function Edit (props) {
  const classes = useStyles()
  const dispatch = useDispatch()
  const pageJson = useSelector(state => state.edit.pageJson)
  const pageInfo = useSelector(state => state.common.pageInfo)
  const isSaving = useSelector(state => state.editSave.pending > 0)

  const callback = res => {
    if (res.status !== 200) {
      console.log(res)
    }
  }

  useEffect(() => {
    const { pageId } = props
    if (typeof pageId !== 'undefined') {
      dispatch(getPageJson(pageId, callback))
      dispatch(getEnglishPageJson(pageId, callback))
    }
  }, [dispatch, props.pageId])

  return (
    <Grid
      alignItems='flex-start'
      container
      direction='row'
      className={classes.editGrid}
      // spacing={4}
    >
      <Grid xs={3} key='0' item className={classes.gridItem}>
        <ComponentTree pageId={props.pageId} />
      </Grid>
      <Grid xs={9} key='1' item className={classes.gridItem}>
        <Box
          display='flex'
          flexDirection='column'
          style={{ height: '100%', marginLeft: '2rem' }}
        >
          <Box style={{ marginBottom: '30px' }}>
            <PublishBar pageId={props.pageId} />
          </Box>
          <Box className={classes.gridItemEditForm}>
            <EditForm pageId={props.pageId} />
          </Box>
        </Box>
      </Grid>
      <Loader
        open={isSaving}
        message={
          hasLinkedSheet(pageJson)
            ? 'Saving… Loading table links, this may take a moment.'
            : 'Saving…'
        }
      />
    </Grid>
  )
}
