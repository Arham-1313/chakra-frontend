import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../../styles/colors.module.css'

const useStyles = makeStyles({
  editBox: {
    // display: 'flex',
    // flexDirection: 'column',
    // justifyContent: 'space-between',
    backgroundColor: colors.ns3,
    borderRadius: '12px',
    height: '100%'
  },
  innerBox: {
    paddingLeft: '1%',
    paddingRight: '1%',
    paddingBottom: '1%',
    paddingTop: '1%'
  },
  innerBoxForm: {
    paddingLeft: '1%',
    paddingRight: '1%',
    paddingBottom: '1%',
    paddingTop: '1%',
    height: '90%',
    display: 'flex',
    justifyContent: 'flex-start',
    flexDirection: 'column'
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
  },
  textEditFormControl: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'left',
    alignItems: 'flex-start',
    width: '400px',
    margin: '10px'
  },
  dropdownWithCaptionFormControl: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'left',
    alignItems: 'flex-start',
    margin: '10px'
  },
  containerInfoHeader: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  divider: { borderBottomColor: colors.ns6, borderBottomWidth: '1px' },
  saveButtonGroup: {
    marginTop: 'auto',
    marginBottom: '40px'
  }
})

export default useStyles
