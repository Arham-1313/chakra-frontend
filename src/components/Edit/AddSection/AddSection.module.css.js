import makeStyles from '@mui/styles/makeStyles'

import { colors } from '../../../../styles/colors.module.css'
const useStyles = makeStyles({
  dialogTitle: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    font: 'Work Sans',
    fontColor: colors.dialogTitle,
    fontSize: '18px',
    fontWeight: '500'
  },
  dialogContentText: {
    font: 'Work Sans',
    fontColor: colors.dialogText,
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
