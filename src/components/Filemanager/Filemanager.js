import React, { useRef } from 'react'
import ItemOptions from './ItemOptions'
import GridView from './GridView'
import BreadCrumbs from './BreadCrumbs'
import { useDispatch } from 'react-redux'
import { setActiveItems } from '../../../redux/actions/Filemanager/Item/itemActions'
import { Box, Divider } from '@material-ui/core'
import SidebarLayout from '../../../layouts/SidebarLayout'
import Header from './Header'
import EditModalEditProvider from '../../hooks/editModalProvider'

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
      <Box display='flex' flexDirection='column' height='100%' overflow='hidden' >
        <EditModalEditProvider>
          <div>
            <Header />
            <Box display='flex' justifyContent='space-between' margin='1rem'>
              <BreadCrumbs />
              <ItemOptions />
            </Box>
            <Divider />
          </div>
        </EditModalEditProvider>

        <div ref={ref} onClick={handleReset} style={{ flexGrow: 2, overflow: 'hidden auto' }}>
          <GridView />
        </div>
      </Box>
    </SidebarLayout>
  )
}
export default Filemanager
