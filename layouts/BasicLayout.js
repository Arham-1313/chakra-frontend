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
    overflowY: 'auto'
  },
  childContainer: {
    minHeight: '90vh',
    backgroundColor: colors.ns2,
    paddingBottom: '6rem',
    // overflowX: 'hidden'
  }
})

export default function BasicLayout ({ children }) {
  const styles = useStyles()

  const { width, height } = useWindowDimensions()

  return (
    <div className={styles.layoutContainer}>
      <ToastProvider>
        <Grid container>
          <Grid item xs={12} style={{ position: 'sticky', top: '0', zIndex: '200' }}>
            <Navbar />
          </Grid>
          <Grid className={styles.childContainer} item xs={12}>
            {children}
          </Grid>
          <Grid item xs={12}>
            <Footer />
          </Grid>
        </Grid>
      </ToastProvider>
    </div>
  )
}
