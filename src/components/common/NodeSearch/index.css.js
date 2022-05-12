import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../../styles/colors.module.css'

const useStyles = makeStyles({
  textfieldControl: {
    width: '100%',
  },
  textfieldInput: {
    marginTop: '0.75rem',
    backgroundColor: colors.formFieldbgColor,
  },
})
export default useStyles
