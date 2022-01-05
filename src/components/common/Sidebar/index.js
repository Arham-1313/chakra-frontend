import List from '@material-ui/core/List'
import ListItem from '@material-ui/core/ListItem'
import ListItemText from '@material-ui/core/ListItemText'
import Divider from '@material-ui/core/Divider'
import React from 'react'
import sideStyles from './Sidebar.module.css'
import { useSelector, useDispatch } from 'react-redux'
import clsx from 'clsx'
import { useEffect, useState } from 'react'
import { getHomepageNode, setActiveNode } from '../../../../redux/actions/Home'

function Sidebar () {
  const classes = sideStyles()
  const dispatch = useDispatch()
  const nodesData = useSelector(state => state.home)

  const [sideOpt, setSideOpt] = useState([])

  const [activeSpecialNode, setActiveSpecialNode] = useState('')

  useEffect(() => {
    dispatch(getHomepageNode())
    if (nodesData.data !== {}) {
      let updatedSideOpt = []
      for (let specialNode in nodesData.data) {
        updatedSideOpt.push({ option: specialNode })
      }
      if (updatedSideOpt[0]) {
        setActiveSpecialNode(updatedSideOpt[0].option)
        dispatch(setActiveNode(updatedSideOpt[0].option))
      }
      setSideOpt(updatedSideOpt)
    }
  }, [nodesData.isLoaded])

  useEffect(() => {
    dispatch(setActiveNode(activeSpecialNode))
  }, [activeSpecialNode])

  return (
    <div className={classes.sideList}>
      <List>
        {sideOpt.map((opt, index) => {
          return (
            <ListItem
              button
              key={index}
              className={clsx({
                [classes.listItems]: true,
                [classes.listActive]: activeSpecialNode === opt.option
              })}
              onClick={() => setActiveSpecialNode(opt.option)}
            >
              <ListItemText
                primary={opt.option}
                className={clsx({
                  [classes.listItem]: true,
                  [classes.listItemActive]: activeSpecialNode === opt.option
                })}
              />
            </ListItem>
          )
        })}
      </List>
    </div>
  )
}

export default Sidebar
