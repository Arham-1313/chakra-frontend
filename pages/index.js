import SidebarLayout from '../layouts/SidebarLayout'
import { Box } from '@mui/material'
import BasicLayout from '../layouts/BasicLayout'

export default function Home () {
  return (
    <SidebarLayout>
      <Box style={{ background: '#f4f6f9', height: '100%' }}>Homepage</Box>
    </SidebarLayout>
  )
}
