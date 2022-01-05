import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../styles/colors.module.css'

const useStyles = makeStyles({
  accordion: {
    boxShadow: 'none',
    '&:before': {
      display: 'none'
    },
    background: colors.ns2
  },
  accordionSummary: {
    flexDirection: 'row-reverse'
  },
  accordionDetails: {
    display: 'flex',
    flexDirection: 'column',
    paddingTop: '0px'
  },
  accordionContainer: {
    display: 'flex',
    flexDirection: 'column'
  },
  homeContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    fontFamily: 'Work Sans',
    background: colors.ns2,
    flexDirection: 'column',
    height: '100%',
    padding: '40px 50px',
    justifyContent: 'flex-start',
    '& .MuiTypography-root': {
      fontFamily: 'Work Sans'
    },
    '& .MuiAccordionSummary-content': {
      margin: '0px'
    },
    '& .MuiAccordion-root': {
      margin: '0px'
    },
    '& .MuiIconButton-root': {
      marginRight: '5px'
    },
    '& .MuiAccordionSummary-root': {
      position: 'relative',
      left: '-20px'
    }
  },
  headerFlex: {
    margin: '30px',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  pageFlex: {
    margin: '10px',
    paddingLeft: '5px'
  },
  statusInfo: {
    fontSize: '0.8rem',
    borderRadius: '4px',
    padding: '1px 5px',
    width: '80px',
    textAlign: 'center',
    textTransform: 'capitalize'
  },
  iconFlex: {
    width: '150px',
    display: 'flex',
    justifyContent: 'space-between',
    flexDirection: 'row'
  }
})

export default useStyles
