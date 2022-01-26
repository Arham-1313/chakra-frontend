import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../../styles/colors.module.css'
const useStyles = makeStyles({
  dialogTitle: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    font: 'Work Sans',
    fontColor: colors.ns9,
    width: '100%'
  },
  dialogContentText: {
    font: 'Work Sans',
    fontColor: colors.ns7,
    fontSize: '0.875rem',
    fontWeight: '400',
    marginBottom: '8px'
  },
  dialogAction: {
    display: 'flex',
    justifyContent: 'flex-start'
  },
  button: {
    marginBottom: '20px'
  }
})

export default useStyles
