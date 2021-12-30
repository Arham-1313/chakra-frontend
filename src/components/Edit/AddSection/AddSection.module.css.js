import { makeStyles } from '@material-ui/core/styles'

import { colors } from '../../../../styles/colors.module.css'
const useStyles = makeStyles({
  dialogTitle: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    font: 'Work Sans',
    fontColor: colors.ns9,
    fontSize: '18px',
    fontWeight: '500'
  },
  dialogContentText: {
    font: 'Work Sans',
    fontColor: colors.ns7,
    fontSize: '14px',
    fontWeight: '400',
    marginBottom: '8px'
  },
  dialogAction: {
    display: 'flex',
    justifyContent: 'flex-start'
  }
})

export default useStyles
