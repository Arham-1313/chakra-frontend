import React, { useRef } from 'react'
import Bar from './bar'
import GridView from './grid-view'
import Progress from './progress'
import { useDispatch } from 'react-redux'
import { setActiveItems } from '../../../redux/actions/item/itemActions'
import { Box, Divider } from '@material-ui/core'
import SidebarLayout from '../../../layouts/SidebarLayout'

const Filemanager = () => {
  const dispatch = useDispatch()
  const ref = useRef(null)

  const handleReset = e => {
    if (e.target === ref.current) {
      dispatch(setActiveItems([]))
    }
  }
  return (
    <SidebarLayout>
      <Box display='flex' flexDirection='column' height='100%'>
        <div>
          <Bar />
          <Progress />
          <Divider />
        </div>

        <div ref={ref} onClick={handleReset} style={{ flexGrow: 2 }}>
          <GridView />
        </div>
      </Box>
    </SidebarLayout>
  )
}
export default Filemanager
