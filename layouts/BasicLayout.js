import Navbar from '../src/components/common/Navbar'
import Footer from '../src/components/common/Footer'
import { Grid } from '@material-ui/core'

import { colors } from '../styles/colors.module.css'

export default function BasicLayout ({ children }) {
  return (
    <div style={{ position: 'relative', height: '100vh', width: '100vw' }}>
      <Grid container>
        <Grid item xs={12}>
          <Navbar />
        </Grid>
        <Grid
          style={{ height: '86vh', backgroundColor: colors.ns2 }}
          item
          xs={12}
        >
          {children}
        </Grid>
        <Grid item xs={12}>
          <Footer />
        </Grid>
      </Grid>
    </div>
  )
}
