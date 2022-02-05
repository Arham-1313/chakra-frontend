import Navbar from '../src/components/common/Navbar'
import Footer from '../src/components/common/Footer'
import Sidebar from '../src/components/common/Sidebar'
import { Grid } from '@material-ui/core'
import { makeStyles } from '@material-ui/core/styles'
import { useWindowDimensions } from '../src/utils/getWindowDimensions'
import ToastProvider from '../src/hooks/toastProvider'

const useStyles = makeStyles({
  layoutContainer: {
    position: 'relative',
    height: '100vh',
    overflowX: 'hidden',
    width: '100vw'
  },
  childContainer: {
    minHeight: '90vh',
    paddingBottom: '6rem',
    overflowX: 'hidden'
  }
})

export default function SidebarLayout ({ children }) {
  const styles = useStyles()

  const { width, height } = useWindowDimensions()

  return (
    <div className={styles.layoutContainer}>
      <ToastProvider>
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
      </ToastProvider>
    </div>
  )
}
