const CheckoutFormComponent = require("../components/checkout-form.component");
const BasePage = require("./base.page");

class CheckoutPage extends BasePage {
  constructor() {
    super("/checkout-step-one.html");
    this.checkoutForm = new CheckoutFormComponent();
  }
}

module.exports = CheckoutPage;
