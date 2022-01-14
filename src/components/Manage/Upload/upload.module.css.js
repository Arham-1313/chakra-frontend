import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../../styles/colors.module.css'

const useStyles = makeStyles({
  container: {
    boxShadow: '0rem 0.25rem 1.25rem 0rem #0000001f',
    borderRadius: '0.5rem',
    paddingLeft: '3rem',
    paddingRight: '3rem',
    paddingTop: '1.5rem',
    paddingBottom: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-evenly'
  },
  headingClosebutton: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.5rem',
    width: '30rem',
    alignSelf: 'center'
  },
  dialogcontext: {
    cursor: 'pointer',
    height: '13rem',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-evenly',
    gap: '1rem'
  },
  dialogcontexttext: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-betweem',
    gap: '1rem'
  },
  dropzone: {
    backgroundColor: colors.ns2,
    height: '3rem',
    width: 'inherit',
    backgroundColor: colors.ns2,
    width: '30rem',
    display: 'flex',
    alignItems: 'center',
    borderRadius: '0.25rem'
  },
  uploaded: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  }
})
export default useStyles
