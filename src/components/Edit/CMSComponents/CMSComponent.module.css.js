import makeStyles from '@mui/styles/makeStyles'
import { colors } from '../../../../styles/colors.module.css'
export const header = {
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between'
}
const useStyles = makeStyles({
  editBox: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    backgroundColor: colors.ns3
  },
  typeSelect: {
    display: 'inline-block',
    color: colors.ns5,
    backgroundColor: colors.typeSelect,
    width: '15rem'
  },
  typeSelectHeader: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between'
  }
})

export default useStyles
