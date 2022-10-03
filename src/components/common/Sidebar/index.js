import List from '@material-ui/core/List'
import ListItem from '@material-ui/core/ListItem'
import ListItemText from '@material-ui/core/ListItemText'
import Divider from '@material-ui/core/Divider'
import React from 'react'
import sideStyles from './Sidebar.module.css'
import { useSelector, useDispatch } from 'react-redux'
import clsx from 'clsx'
import { useEffect, useState } from 'react'
import { getRootNodes } from '../../../../redux/actions/Home'
import Link from 'next/link'

function Sidebar() {
  const classes = sideStyles()
  const dispatch = useDispatch()
  const homeStore = useSelector(state => state.home)
  const loginStore = useSelector(state => state.login)

  const [folders, setFolders] = useState([])

  useEffect(() => {
    if (homeStore.rootNodes === null || homeStore.rootNodes === {}) {
      dispatch(getRootNodes(status => {}))
    } else if (homeStore.rootNodes !== {}) {
      setFolders(homeStore.rootNodes)
    }
  }, [dispatch, homeStore])

  return (
    <div className={classes.sideList}>
      <List>
        {loginStore.user && loginStore.user.is_chakra_admin && (
          <>
            <Link href='/permissions/grant' shallow>
              <a>
                <ListItem
                  key={folders.length + 1}
                  button
                  className={clsx({
                    [classes.listItems]: true,
                    [classes.listActive]:
                      homeStore.activeNode === 'Grant Permission',
                  })}
                >
                  <ListItemText
                    key={folders.length + 2}
                    primary={'Grant Permission'}
                    className={clsx({
                      [classes.listItem]: true,
                      [classes.listItemActive]:
                        homeStore.activeNode === 'Grant Permission',
                    })}
                  />
                </ListItem>
              </a>
            </Link>
            <Link href='/permissions/manage' shallow>
              <a>
                <ListItem
                  button
                  className={clsx({
                    [classes.listItems]: true,
                    [classes.listActive]:
                      homeStore.activeNode === 'Manage Permission',
                  })}
                >
                  <ListItemText
                    primary={'Manage Permission'}
                    className={clsx({
                      [classes.listItem]: true,
                      [classes.listItemActive]:
                        homeStore.activeNode === 'Manage Permission  ',
                    })}
                  />
                </ListItem>
              </a>
            </Link>
            <Divider style={{ margin: '10px 0px' }} />
          </>
        )}
        {loginStore.user && loginStore.user.is_josh_user && (
          <>
            <Link href={'/fman/'} shallow>
              <a>
                <ListItem
                  key={folders.length + 3}
                  button
                  className={clsx({
                    [classes.listItems]: true,
                    [classes.listActive]:
                      homeStore.activeNode === 'Filemanager',
                  })}
                >
                  <ListItemText
                    key={folders.length + 2}
                    primary={'Filemanager'}
                    className={clsx({
                      [classes.listItem]: true,
                      [classes.listItemActive]:
                        homeStore.activeNode === 'Filemanager',
                    })}
                  />
                </ListItem>
              </a>
            </Link>
            <Divider style={{ margin: '10px 0px' }} />
          </>
        )}
        {loginStore.user && (
          <>
            <Link href={'/menu/'} shallow>
              <a>
                <ListItem
                  key={folders.length + 5}
                  button
                  className={clsx({
                    [classes.listItems]: true,
                    [classes.listActive]: homeStore.activeNode === 'MenuEditor',
                  })}
                >
                  <ListItemText
                    key={folders.length + 6}
                    primary={'MenuEditor'}
                    className={clsx({
                      [classes.listItem]: true,
                      [classes.listItemActive]:
                        homeStore.activeNode === 'MenuEditor',
                    })}
                  />
                </ListItem>
              </a>
            </Link>
            <Divider style={{ margin: '10px 0px' }} />
          </>
        )}
        {loginStore.user && loginStore.user.is_conf_admin && (
          <>
            <Link href={'/confman/subdomain'} shallow>
              <a>
                <ListItem
                  key={folders.length + 7}
                  button
                  className={clsx({
                    [classes.listItems]: true,
                    [classes.listActive]: homeStore.activeNode === 'Subdomain-Domain Management',
                  })}
                >
                  <ListItemText
                    key={folders.length + 8}
                    primary={'Subdomain-Domain Management'}
                    className={clsx({
                      [classes.listItem]: true,
                      [classes.listItemActive]:
                        homeStore.activeNode === 'Subdomain-Domain Management',
                    })}
                  />
                </ListItem>
              </a>
            </Link>
            <Link href='/confman/shorturls' shallow>
              <a>
                <ListItem
                  button
                  className={clsx({
                    [classes.listItems]: true,
                    [classes.listActive]:
                      homeStore.activeNode === 'Short-Url Management',
                  })}
                >
                  <ListItemText
                    primary={'Short-Url Management'}
                    className={clsx({
                      [classes.listItem]: true,
                      [classes.listItemActive]:
                        homeStore.activeNode === 'Short-Url Management  ',
                    })}
                  />
                </ListItem>
              </a>
            </Link>
            <Divider style={{ margin: '10px 0px' }} />
          </>
        )}
        {folders.map((opt, index) => {
          return (
            <Link key={index} href={`/home/${opt.id}/`} shallow>
              <a>
                <ListItem
                  button
                  key={index}
                  className={clsx({
                    [classes.listItems]: true,
                    [classes.listActive]:
                      window.location.pathname === `/home/${opt.id}/`,
                  })}
                >
                  <ListItemText
                    primary={opt.folder_name}
                    className={clsx({
                      [classes.listItem]: true,
                      [classes.listItemActive]:
                        window.location.pathname === `/home/${opt.id}/`,
                    })}
                  />
                </ListItem>
              </a>
            </Link>
          )
        })}
      </List>
    </div>
  )
}

export default Sidebar
