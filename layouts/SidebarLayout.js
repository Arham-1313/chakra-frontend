import Navbar from '../src/components/common/Navbar'
import Footer from '../src/components/common/Footer'
import Sidebar from '../src/components/common/Sidebar'
import { Grid } from '@material-ui/core'

export default function SidebarLayout ({ children }) {
  return (
    <div style={{ position: 'relative', height: '100vh', width: '100vw' }}>
      <Grid container>
        <Grid item xs={12}>
          <Navbar />
        </Grid>
        <Grid item xs={12}>
          <Grid style={{ height: '86vh' }} container>
            <Grid item xs={3}>
              <Sidebar />
            </Grid>
            <Grid item xs={9}>
              {children}
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12}>
          <Footer />
        </Grid>
      </Grid>
    </div>
  )
}
