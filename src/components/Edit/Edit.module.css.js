import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../styles/colors.module.css'

const useStyles = makeStyles({
  editGrid: {
    // marginTop: '4%',
    paddingTop: '2%',
    paddingLeft: '2%',
    paddingRight: '2%',
    height: '100%'
  },
  gridItem: {
    height: '100%',
    overflowY: 'scroll'
  },
  gridItemEditForm: {
    height: '85%',
    overflowY: 'scroll',
    backgroundColor: colors.ns3,
    borderRadius: '12px'
  }
})

export default useStyles
