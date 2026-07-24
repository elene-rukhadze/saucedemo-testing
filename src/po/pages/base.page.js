class BasePage {
  constructor(url) {
    this.url = url;
  }

  open() {
    return browser.url(this.url);
  }

  async isOpened() {
    await expect(browser).toHaveUrl(expect.stringContaining(this.url));
  }
}

module.exports = BasePage;
