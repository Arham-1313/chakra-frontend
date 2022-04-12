import { makeStyles } from '@material-ui/core/styles'

export const useStyles = makeStyles({
  folderCard: {
    width: '95px',
    margin: '1.5rem',
    marginLeft: '3rem',
    marginRight: '3rem',
    height: 'max-content',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  folderIcon: {
    width: 'max-content',
    margin: 'auto'
  },
  folderName: {
    width: 'max-content',
    margin: 'auto'
  },
  folderActive: {
    display: 'block',
    width: 'max-content',
    marginRight: 'auto',
    marginLeft: 'auto',
    boxSizing: 'content-box',
    backgroundColor: '#eaeaea',
    textAlign: 'center',
    position: 'relative'
  },
  folderInactive: {
    display: 'block',
    boxSizing: 'content-box',
    width: 'max-content',
    marginRight: 'auto',
    marginLeft: 'auto',
    textAlign: 'center',
    position: 'relative'
  }
})
