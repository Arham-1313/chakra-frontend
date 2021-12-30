import Grid from '@material-ui/core/Grid'
import EditForm from './CMSComponents'
import ComponentTree from './ComponentTree'
import PublishBar from './PublishBar'
import { getPageJson } from '../../../redux/actions/Edit'

import { useSelector, useDispatch } from 'react-redux'
import { useEffect } from 'react'

export default function Edit (props) {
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
    console.log('Page Id --', pageId)
    if (typeof pageId !== 'undefined') {
      dispatch(getPageJson(pageId, callback))
    }
  }, [dispatch, props.pageId])

  return (
    <Grid container direction='row' spacing={2}>
      <Grid xs={2} key='0' item>
        <ComponentTree pageId={props.pageId} />
      </Grid>
      <Grid xs={8} key='1' item>
        <Grid container direction='column' xs={12} spacing={2}>
          <PublishBar />
          <EditForm pageId={props.pageId} />
        </Grid>
      </Grid>
      <Grid xs={2} key='2' item>
        <div>Item 3</div>
      </Grid>
    </Grid>
  )
}
