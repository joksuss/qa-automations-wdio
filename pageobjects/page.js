const { browser } = require('@wdio/globals')

//file ini untuk fungsi yg bisa di pake di semua halaman
module.exports = class Page {
    open (path) {
        return browser.url(`https://the-internet.herokuapp.com/${path}`)
    }
}