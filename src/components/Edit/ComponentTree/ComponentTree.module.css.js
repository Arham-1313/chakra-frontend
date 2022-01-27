import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../../styles/colors.module.css'
const useStyles = makeStyles({
  box: {
    backgroundColor: colors.white,
    borderRadius: '12px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    height: '95%'
  },
  treeBox: {
    paddingBottom: '10%'
  },
  heading: {
    padding: '3%'
  },
  treeBox: {
    height: '90%',
    overflowY: 'auto',
    overflowX: 'auto'
  },
  treeView: {
    paddingTop: '6%',
    paddingLeft: '2%'
  },
  treeLabel: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  deleteIcon: {
    marginRight: '8px'
  }
})

export default useStyles
