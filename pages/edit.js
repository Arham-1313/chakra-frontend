import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import { styled } from '@mui/material/styles'
import EditForm from '../src/components/Edit/CMSComponents'
import ComponentTree from '../src/components/Edit/ComponentTree'
import PublishBar from '../src/components/Edit/PublishBar'
import { getPageJson } from '../redux/actions/Edit'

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
  const jsonData = useSelector(state => state.edit.jsonData)

  useEffect(() => {
    dispatch(getPageJson(1, callback))
  }, [dispatch])

  useEffect(() => {}, [jsonData])

  const callback = res => {
    if (res !== 200) {
      console.log(res)
    }
  }

  return (
    <div>
      <Stack fullWidth direction='row' spacing={2}>
        <ComponentTree />
        <Stack direction='column' spacing={2}>
          <PublishBar />
          {/* <ComponentPalette /> */}
          <EditForm />
        </Stack>
        <Item>Item 3</Item>
      </Stack>
    </div>
  )
}
