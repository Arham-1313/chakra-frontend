import Backdrop from '@material-ui/core/Backdrop'
import CircularProgress from '@material-ui/core/CircularProgress'
import Typography from '@material-ui/core/Typography'
import { makeStyles } from '@material-ui/core/styles'

const useStyles = makeStyles(theme => ({
  backdrop: {
    zIndex: theme.zIndex.drawer + 1,
    color: '#fff',
    flexDirection: 'column'
  },
  message: {
    marginTop: theme.spacing(2)
  }
}))

export default function Loader ({ open, handleClose, message }) {
  const classes = useStyles()

  return (
    <div>
      <Backdrop className={classes.backdrop} open={open} onClick={handleClose}>
        <CircularProgress color='inherit' />
        {message && (
          <Typography className={classes.message}>{message}</Typography>
        )}
      </Backdrop>
    </div>
  )
}
