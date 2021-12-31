import Grid from '@material-ui/core/Grid'
import EditForm from './CMSComponents'
import ComponentTree from './ComponentTree'
import PublishBar from './PublishBar'
import { getPageJson } from '../../../redux/actions/Edit'
import useStyles from './Edit.module.css'

import { useSelector, useDispatch } from 'react-redux'
import { useEffect } from 'react'

export default function Edit (props) {
  const classes = useStyles()
  const dispatch = useDispatch()
  const pageJson = useSelector(state => state.edit.pageJson)
  useEffect(() => {}, [pageJson])

  const callback = res => {
    if (res !== 200) {
      console.log(res)
    }
  }

  useEffect(() => {
    const { pageId } = props
    if (typeof pageId !== 'undefined') {
      dispatch(getPageJson(pageId, callback))
    }
  }, [dispatch, props.pageId])

  return (
    <Grid
      alignItems='flex-start'
      container
      direction='row'
      className={classes.editGrid}
      spacing={4}
    >
      <Grid xs={2} key='0' item className={classes.gridItem}>
        <ComponentTree pageId={props.pageId} />
      </Grid>
      <Grid xs={8} key='1' item className={classes.gridItem}>
        <Grid
          container
          direction='column'
          xs={12}
          spacing={3}
          justifyContent='flex-start'
          className={classes.gridItem}
        >
          <Grid key='0' item>
            <PublishBar />
          </Grid>
          <Grid key='1' item className={classes.gridItemEditForm}>
            <EditForm pageId={props.pageId} />
          </Grid>
        </Grid>
      </Grid>
      <Grid xs={2} key='2' item className={classes.gridItem}>
        <div>Item 3</div>
      </Grid>
    </Grid>
  )
}
