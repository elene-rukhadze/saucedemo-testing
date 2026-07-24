const BaseComponent = require("./base.component");

class SideMenuComponent extends BaseComponent {
  constructor() {
    super(".bm-item-list");
  }

  /**
   *
   * @param {"allitems" | "about" | "logout" | "resetapp"} param
   * @returns
   */
  choose(param) {
    const selectors = {
      allitems: "[data-test^='inventory']",
      about: "[data-test^='about']",
      logout: "[data-test^='logout']",
      resetapp: "[data-test^='reset']",
    };

    const selector = selectors[param.toLowerCase()];

    if (!selector) {
      throw new Error(`invalid option: ${param}`);
    }

    return this.root.$(selector);
  }
}

module.exports = SideMenuComponent;
