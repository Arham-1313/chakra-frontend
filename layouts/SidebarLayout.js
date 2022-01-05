import Navbar from '../src/components/common/Navbar'
import Footer from '../src/components/common/Footer'
import Sidebar from '../src/components/common/Sidebar'
import { Grid } from '@material-ui/core'
import { makeStyles } from '@material-ui/core/styles'

const useStyles = makeStyles({
  layoutContainer: {
    position: 'relative',
    height: '100vh',
    width: '100vw'
  },
  childContainer: {
    height: '90vh',
    overflowX: 'hidden'
  }
})

export default function SidebarLayout ({ children }) {
  const styles = useStyles()

  return (
    <div className={styles.layoutContainer}>
      <Grid container>
        <Grid item xs={12}>
          <Navbar />
        </Grid>
        <Grid item xs={12}>
          <Grid className={styles.childContainer} container>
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
