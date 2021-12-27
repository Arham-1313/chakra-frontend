import axios from 'axios';
import { OAUTH, LOGIN_CHECK } from './backend_urls';

async function getUser(code) {
    let log = false;
    let user = null;
    if (code !== undefined && code !== null) {
        user = await axios
            .get(`${OAUTH.concat(code)}`, { withCredentials: true })
            .then(res => {
                return res.data.user;
            })
            .catch(err => {
                return null;
            })
        if (user !== null) {
            log = true;
        }
    } else {
        let res = await axios
            .get(`${LOGIN_CHECK}`, { withCredentials: true })
            .then(res => res.data)
            .catch(err => {
                log = false;
                return null;
            })
        if (res !== null) {
            user = res.loggedIn === true ? res.user : null;
            log = res.loggedIn;
        }
    }
    const payload = {
        user: user,
        log: log
    }
    return payload;
}

export default getUser;
