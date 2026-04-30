const { $ } = require('@wdio/globals') //untuk pake selector element $ (artinya ambil element dengan id/class/type)
const Page = require('./page') //untuk mengambil parent nya biar bisa gunain functionnya

//membuat class LoginPage dan mewarisi semua function dari Page 
class LoginPage extends Page {

    //untuk mengambil nilainyas
    get inputUsername () {
        return $('#username')
    }

    get inputPassword () {
        return $('#password')
    }

    get btnLogin () {
        return $('button[type="submit"]')
    }

    //untuk membuka halaman heroku di halaman login (hanya di tulis login karena di page.js sudah ada url nya)
    open () {
        return super.open('login')
    }

    //membuat fungsi login agar bisa digunakan
    async login (username, password) {
        await this.inputUsername.setValue(username)
        await this.inputPassword.setValue(password)
        await this.btnLogin.click()
    }

    get usernameSauce(){
        return $('#user-name')
    }

    get passwordSauce(){
        return $('#password')
    }

    async loginSauce (usernameSauce, passwordSauce) {
        await this.inputUsername.setValue(usernameSauce)
        await this.inputPassword.setValue(passwordSauce)
        await this.btnLoginSauce.click()
    }


}

module.exports = new LoginPage()