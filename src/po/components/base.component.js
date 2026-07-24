class BaseComponent {
  constructor(rootSelector) {
    this.rootSelector = rootSelector;
  }

  get root() {
    return $(this.rootSelector);
  }

  async waitTilReady() {
    await this.root.waitForDisplayed();
  }
}

module.exports = BaseComponent;
