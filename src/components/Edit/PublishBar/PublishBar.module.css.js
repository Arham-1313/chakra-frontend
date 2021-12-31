import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../../styles/colors.module.css'

export const useStyles = makeStyles({
  bar: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.white,
    height: '60px',
    borderRadius: '12px'
  },
  saveAndExitBox: {
    paddingLeft: '1.5%'
  },
  previewBox: {
    paddingRight: '1.5%'
  }
})
