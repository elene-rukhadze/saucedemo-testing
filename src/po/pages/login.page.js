const LoginBoxComponent = require("../components/loginbox.component");
const BasePage = require("./base.page");

class LoginPage extends BasePage {
  constructor() {
    super("");
    this.loginBox = new LoginBoxComponent();
  }

  async login(username, password) {
    await this.loginBox.username.setValue(username);
    await this.loginBox.password.setValue(password);
    await this.loginBox.loginButton.click();
  }

  errorMsg() {
    return this.loginBox.errorMessage;
  }
}

module.exports = LoginPage;
