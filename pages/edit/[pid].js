import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import { styled } from '@mui/material/styles'
import EditForm from '../../src/components/Edit/CMSComponents'
import ComponentTree from '../../src/components/Edit/ComponentTree'
import PublishBar from '../../src/components/Edit/PublishBar'
import { getPageJson } from '../../redux/actions/Edit'
import { useRouter } from 'next/router'

import { useSelector, useDispatch } from 'react-redux'
import { useEffect } from 'react'

const Item = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary
}))

export default function DirectionStack () {
  const dispatch = useDispatch()
  const pageJson = useSelector(state => state.edit.pageJson)

  const router = useRouter()

  useEffect(() => {
    const { pid } = router.query
    if (typeof pid !== 'undefined') {
      dispatch(getPageJson(pid, callback))
    }
  }, [dispatch, router])

  useEffect(() => {}, [pageJson])

  const callback = res => {
    if (res !== 200) {
      console.log(res)
    }
  }

  return (
    <div>
      <Stack fullWidth direction='row' spacing={2}>
        <ComponentTree pageId={router.query.pid} />
        <Stack direction='column' spacing={2}>
          <PublishBar />
          {/* <ComponentPalette /> */}
          <EditForm pageId={router.query.pid} />
        </Stack>
        <Item>Item 3</Item>
      </Stack>
    </div>
  )
}
