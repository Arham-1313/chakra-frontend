import Navbar from '../src/components/common/Navbar'
import Footer from '../src/components/common/Footer'
import { Grid } from '@material-ui/core'
import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../styles/colors.module.css'
import { useWindowDimensions } from '../src/utils/getWindowDimensions'
import ToastProvider from '../src/hooks/toastProvider'

const useStyles = makeStyles({
  layoutContainer: {
    position: 'relative',
    overflowX: 'hidden',
    height: '100vh',
    width: '100vw',
    overflowY: 'auto',
  },
  childContainer: {
    backgroundColor: colors.ns2,
    overflow: 'scroll',
    flexGrow: 1,
  },
})

export default function BasicLayout({ children }) {
  const styles = useStyles()

  return (
    <div className={styles.layoutContainer}>
      <ToastProvider>
        <Grid
          container
          style={{
            height: '100%',
            flexDirection: 'column',
            flexWrap: 'nowrap',
          }}
        >
          <Grid item>
            <Navbar />
          </Grid>
          <Grid className={styles.childContainer} item>
            {children}
          </Grid>
          <Grid item>
            <Footer />
          </Grid>
        </Grid>
      </ToastProvider>
    </div>
  )
}
