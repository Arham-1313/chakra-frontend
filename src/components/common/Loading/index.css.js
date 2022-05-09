import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../../styles/colors.module.css'

const useStyles = makeStyles({
  container: {
    height: '100%',
    background: colors.ns2,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  chakra: {
    position: 'absolute',
    top: '22px',
    left: '30px',
    animation: `$myEffect 4s linear infinite`,
  },
  '@keyframes myEffect': {
    '100%': {
      transform: 'rotate(360deg)',
    },
  },
})
export default useStyles
