const BaseComponent = require("./base.component");

class LoginBoxComponent extends BaseComponent {
  constructor() {
    super(".login-box");
  }

  get username() {
    return this.root.$("[placeholder='Username']");
  }

  get password() {
    return this.root.$("[placeholder='Password']");
  }

  get errorMessage() {
    return this.root.$(".error-message-container");
  }

  get loginButton() {
    return this.root.$("[id='login-button']");
  }
}

module.exports = LoginBoxComponent;
