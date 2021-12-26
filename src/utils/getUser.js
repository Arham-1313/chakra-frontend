import axios from 'axios';

async function getUser(code) {
    let log = false;
    let user = null;
    if (code !== undefined && code !== null) {
        user = await axios
            .get(`/api/cms_auth/oauth_redirect/?code=${code}`, { withCredentials: true })
            .then(res => {
                return res.data.user;
            })
            .catch(err => {
                console.log(err);
                return null;
            })
        if (user !== null) {
            log = true;
        }
    } else {
        let res = await axios
            .get(`/api/cms_auth/check_login`, { withCredentials: true })
            .then(res => res.data)
            .catch(err => {
                console.log(err);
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
