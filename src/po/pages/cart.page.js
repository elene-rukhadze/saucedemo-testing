const BasePage = require("./base.page");

class CartPage extends BasePage {
  constructor() {
    super("/cart.html");
  }

  get checkoutBtn() {
    return $("#checkout");
  }
}

module.exports = CartPage;
