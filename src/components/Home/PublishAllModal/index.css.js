import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../../styles/colors.module.css'

const useStyles = makeStyles({
  container: {
    height: '100vh',
    width: '100vw',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.bgColormodal,
  },
  headingClosebutton: {
    justifyContent: 'space-between',
  },
  form: {
    width: '50rem',
    height: '25.5rem',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    margin: 'auto',
    background: colors.white,
    boxShadow: '0rem 0.25rem 1.25rem 0rem #0000001f',
    borderRadius: '0.5rem',
    paddingLeft: '4rem',
    paddingRight: '4rem',
    paddingTop: '2.4rem',
    paddingBottom: '2.4rem',
    flexDirection: 'column',
    justifyContent: 'space-evenly',
  },
  publishAll: {
  },
  publishAllBtn: {
    color: '#fff !important',
    backgroundColor: `${colors.ns6} !important`,
    boxShadow: 'none !important',
  },
  formFields: {
    height: '22.5rem',
    flexDirection: 'column',
    justifyContent: 'space-evenly',
  },
  headingText: {
    // The browser's spacing for a paragraph, which these headings used to be.
    margin: '1.5rem 0',
    fontFamily: 'Work Sans, sans-serif',
    fontSize: '1.5rem',
    fontStyle: 'normal',
    fontWeight: 500,
    lineHeight: '0.082rem',
    letterSpacing: '0rem',
    textAlign: 'left',
    color: colors.ns9,
  },
  selectfield: {
    border: 'none',
    backgroundColor: colors.formFieldbgColor,
  },
  selectfieldLabel: {
    fontFamily: '"Work Sans", sans-serif',
    fontSize: '1rem',
    marginLeft: '-0.25rem',
    color: colors.ns7,
  },
  templateAccess: {
    maxHeight: '2.5rem',
  },
  initialtemplate: {
    minWidth: '40%',
    borderRadius: '0.25rem',
  },
})
export default useStyles
