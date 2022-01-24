import { makeStyles } from '@material-ui/core/styles'

export const useStyles = makeStyles({
  fileCard: {
    width: '95px',
    marginLeft: '3rem',
    marginRight: '3rem',
    padding: '1em',
    height: 'max-content',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  fileIcon: {
    margin: 'auto',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column'
  },
  fileName: {
    display: 'flex',
    justifyContent: 'center',
    textAlign: 'center',
    flex: 1
  },
  fileInactive: {
    opacity: 0.8,
    padding: '7px',
    boxSizing: 'content-box'
  },
  fileActive: {
    opacity: 1,
    borderRadius: '5px',
    backgroundColor: '#eaeaea',
    padding: '7px',
    boxSizing: 'content-box'
  }
})
