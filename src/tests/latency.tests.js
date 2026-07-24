const { loginPage, inventoryPage } = require("../po");

const loginData = require("../test-data/login.data");
const logger = require("../utils/logger");

const PRODUCT_NAME = "Sauce Labs Backpack";

describe("handling latency / wait strategies", () => {
  it("should handle delay login, reset app succesfully and log out", async () => {
    await loginPage.open();
    await loginPage.isOpened();

    const user = loginData.find(
      (data) => data.username === "performance_glitch_user",
    );

    logger.info(`logging in as ${user.username}`);

    await loginPage.login(user.username, user.password);

    logger.info("waiting for inventory page to load");

    await inventoryPage.inventoryItems.waitTilReady();
    await inventoryPage.isOpened();

    logger.info("inventory page loaded successfully");

    await inventoryPage.inventoryItems.addToCart(PRODUCT_NAME);
    await expect(inventoryPage.header.badge).toBeDisplayed();
    await expect(inventoryPage.header.badge).toHaveText("1");

    await inventoryPage.header.burgerMenuBtn.click();

    await inventoryPage.sideMenu.waitTilReady();

    logger.info("resetting the state of the app");

    await inventoryPage.sideMenu.choose("resetapp").click();

    await expect(inventoryPage.header.badge).not.toExist();

    logger.info("app resetted succesfully, logging out");

    await inventoryPage.sideMenu.choose("logout").click();
    await loginPage.isOpened();

    logger.info("logout successful");
  });
});
