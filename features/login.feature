# Feature: Login Feature

  # Scenario Outline: As a user, I can log into the secure area

  #   Given I am on the login page
  #   When I login with <username> and <password>
  #   Then I should see a flash message saying <message>

  #   Examples:
  #     | username | password             | message                        |
  #     | tomsmith | SuperSecretPassword! | You logged into a secure area! |
  #     | foobar   | barfoo               | Your username is invalid!      |

# Feature: Login Feature

#   Scenario: User berhasil login

#     Given user membuka halaman login
#     When user login dengan username "tomsmith" dan password "SuperSecretPassword!"
#     Then user melihat pesan "You logged into a secure area!"

#   Scenario: Username salah

#     Given user membuka halaman login
#     When user login dengan username "tom" dan password "SuperSecretPassword!"
#     Then user melihat pesan eror "Your username is invalid!"

#   Scenario: Username salah

#     Given user membuka halaman login
#     When user login dengan username "" dan password "SuperSecretPassword!"
#     Then user melihat pesan eror "Your username is invalid!"

#   Scenario: password salah

#     Given user membuka halaman login
#     When user login dengan username "tomsmith" dan password "SuperSecretPassword"
#     Then user melihat pesan eror "Your password is invalid!"
  
#   Scenario: password salah

#     Given user membuka halaman login
#     When user login dengan username "tomsmith" dan password ""
#     Then user melihat pesan eror "Your password is invalid!"
  

  # INI UNTUK SCNEARIO OUTLINE
Feature: Login Feature
  Scenario Outline: Validasi login
    Given user membuka halaman login
    When user login dengan username "<username>" dan password "<password>"
    Then user melihat pesan "<message>"

    Examples:
      | username  | password               | message                           |
      | tomsmith  | SuperSecretPassword!   | You logged into a secure area!    |
      | tom       | SuperSecretPassword!   | Your username is invalid!         |
      |           | SuperSecretPassword!   | Your username is invalid!         |
      | tomsmith  | SuperSecretPassword    | Your password is invalid!         |
      | tomsmith  |                        | Your password is invalid!         |