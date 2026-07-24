const { postalcode } = require("../../test-data/checkout.data");
const BaseComponent = require("./base.component");

class CheckoutFormComponent extends BaseComponent {
  constructor() {
    super("form");
  }

  /**
   *
   * @param {"firstname" | "lastname" | "postalcode"} info
   * @returns
   */
  input(info) {
    const selectors = {
      firstname: "[placeholder='First Name']",
      lastname: "[placeholder='Last Name']",
      postalcode: "[placeholder='Zip/Postal Code']",
    };

    const selector = selectors[info.toLowerCase()];

    if (!selector) {
      throw new Error(`invalid option: ${info}`);
    }

    return this.root.$(selector);
  }

  get continueBtn() {
    return this.root.$("#continue");
  }

  get errorMessage() {
    return this.root.$("[data-test='error']");
  }
}

module.exports = CheckoutFormComponent;
