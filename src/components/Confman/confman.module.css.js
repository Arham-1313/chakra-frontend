import { makeStyles } from '@material-ui/core/styles'
import { colors } from '../../../styles/colors.module.css'

export const useStyles = makeStyles({
  subdomain: {
    paddingLeft: '68px',
    paddingTop: '25px',
    paddingBottom: '19px',
    fontFamily: 'Work Sans',
    fontStyle: 'normal',
    fontWeight: '400',
    fontSize: '16px',
    lineHeight: '24px',
    color: '#324766'
  },
  statusBox: {
    display: 'flex',
    alignItems: 'center',
    paddingLeft: '44px',
    paddingBottom: '35px',
    color: '#677993'
  },
  statusIcon: {
    paddingLeft: '15px',
    paddingBottom: '10px',
    color: '#677993'
  },
  status: {
    paddingLeft: '15px',
    paddingRight: '20px',
    fontFamily: 'Work Sans',
    fontStyle: 'normal',
    fontWeight: '400',
    fontSize: '16px',
    lineHeight: '24px',
    color: '#677993'
  },
  dash: {
    width: '9px',
    fontFamily: 'Work Sans',
    fontStyle: 'normal',
    fontWeight: '400',
    fontSize: '16px',
    lineHeight: '24px',
    color: ' #91A1B7'
  },
  circleIcon: {
    position: 'relative',
    marginLeft: '10px',
    marginTop: '3px',
    top: '4px'
  },
  count: {
    position: 'absolute',
    marginLeft: '5.5px',
    marginTop: '-2px',
    fontFamily: 'Work Sans',
    fontStyle: 'normal',
    fontWeight: '400',
    fontSize: '12px',
    lineHeight: '24px',
    color: '#000000'
  },
  request: {
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: '43px',
    paddingLeft: '68px',
    fontFamily: 'Work Sans',
    fontStyle: 'normal',
    fontWeight: '400',
    fontSize: '16px',
    lineHeight: '24px',
    color: '#91A1B7'
  },
  requestUser: {
    fontWeight: '500'
  },
  requestDomain: {
    fontWeight: '600'
  },
  button: {
    marginRight: '71px'
  },
  outlinedButton: {
    color: '#91A1B7 !important',
    borderColor: '#91A1B7 !important',
    boxShadow: 'none !important'
  },
  containedButton: {
    color: '#fff !important',
    backgroundColor: '#91A1B7 !important',
    boxShadow: 'none !important'
  }
})
