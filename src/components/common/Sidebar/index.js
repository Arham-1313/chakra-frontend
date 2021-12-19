import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import React from 'react';
import sideStyles from './Sidebar.module.css'

function Sidebar() {
    const sideOpt1 = [{ "id": 1, "option": "Academics" }, { "id": 2, "option": "Admissions" }, { "id": 3, "option": "Resources" }]
    const sideOpt2 = [{ "id": 1, "option": "Directory" }, { "id": 2, "option": "Events" }]
    const classes = sideStyles()
    return (
        <div className={classes.sideList}>
            <List>
                <ListItem button className={classes.listItemsFirst}>
                    <ListItemText primary="Homepage" className={classes.listItem} />
                </ListItem>
                <ListItem button className={classes.listActive}>
                    <ListItemText primary="Institute" className={classes.listItemActive} />
                </ListItem>
                {sideOpt1.map(opt => {
                    return (
                        <ListItem button key={opt.id} className={classes.listItems}>
                            <ListItemText primary={opt.option} className={classes.listItem} />
                        </ListItem>
                    )
                })}
                <Divider className={classes.horizontalLine} />
                {sideOpt2.map(opt => {
                    return (
                        <ListItem button key={opt.id} className={classes.listItems}>
                            <ListItemText primary={opt.option} className={classes.listItem} />
                        </ListItem>
                    )
                })}
            </List>
        </div>
    )
}

export default Sidebar
