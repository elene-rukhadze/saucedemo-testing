const BaseComponent = require("./base.component");

class HeaderComponent extends BaseComponent {
  constructor() {
    super("#header_container");
  }

  get burgerMenuBtn() {
    return this.root.$("#react-burger-menu-btn");
  }

  get cartBtn() {
    return this.root.$(".shopping_cart_link");
  }

  get badge() {
    return this.root.$(".shopping_cart_badge");
  }
}

module.exports = HeaderComponent;
