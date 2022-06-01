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
    width: '100vw',
    overflowY: 'scroll',
  },
  childContainer: {
    display: 'flex',
    overflowY: 'hidden',
  },
})

export default function SidebarLayout({ children }) {
  const styles = useStyles()

  return (
    <div className={styles.layoutContainer}>
      <ToastProvider>
        <Grid
          container
          style={{
            flexDirection: 'column',
            flexWrap: 'nowrap',
            height: '100%',
          }}
        >
          <Grid item xs={12}>
            <Navbar />
          </Grid>
          <Grid item xs={12} style={{ flexGrow: 1 }}>
            <Grid className={styles.childContainer} container>
              <Grid item xs={3} style={{ flex: '1 0 10%', height: '85vh' }}>
                <Sidebar />
              </Grid>
              <Grid
                item
                xs={9}
                style={{
                  overflowY: 'auto',
                  height: '85vh',
                  overflowX: 'hidden',
                }}
              >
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
