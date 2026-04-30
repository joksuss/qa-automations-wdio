const { Given, When, Then } = require('@wdio/cucumber-framework') //mengambail functions dari cucumber
const LoginPage = require('../pageobjects/login.page') //menghubungkan step definitions dengan page objects
const SecurePage = require('../pageobjects/secure.page')
const { expect } = require('@wdio/globals')

Given('user membuka halaman login', async () => {
    await LoginPage.open()
})

When('user login dengan username {string} dan password {string}',async (username, password) => {//stringnya akan di simpan di parameternya
    await LoginPage.login(username, password)
    }
)

// // INI UNTUK MENJALANKAN TANPA SCENARIO OUTLINE
// Then('user melihat pesan {string}', async (message) => {//{string} akan di simpan di parameter message
//    await expect(SecurePage.flashAlert).toHaveText(expect.stringContaining(message))
// })
// Then('user melihat pesan eror {string}', async (message) => {//{string} akan di simpan di parameter message
//    await expect(SecurePage.flashEror).toHaveText(expect.stringContaining(message))
// })

// INI UNTUK SCENARIO OUTLINE
Then('user melihat pesan {string}', async (message) => {
    await expect(SecurePage.flashAlert).toHaveText(expect.stringContaining(message))
})