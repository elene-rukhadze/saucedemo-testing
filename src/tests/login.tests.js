const { loginPage, inventoryPage, cartPage, checkoutPage } = require("../po");

const loginData = require("../test-data/login.data");
const checkoutData = require("../test-data/checkout.data");

const logger = require("../utils/logger");

describe("form validation", () => {
  beforeEach(async () => {
    await loginPage.open();
    await loginPage.isOpened();
  });

  loginData
    .filter((data) => !data.shouldPass)
    .forEach((data) => {
      it(data.title, async () => {
        logger.info(`testing for ${data.title}`);

        await loginPage.login(data.username, data.password);

        await expect(loginPage.errorMsg()).toHaveText(data.errorMessage);

        logger.info(
          `login validation error displayed correctly ${data.errorMessage}`,
        );
      });
    });

  it("not filling the postal code should produce an error", async () => {
    const user = loginData.find(
      (data) => data.username === "standard_user" && data.shouldPass,
    );

    logger.info(`logging in as ${user.username}`);

    await loginPage.login(user.username, user.password);

    await inventoryPage.isOpened();

    await inventoryPage.header.cartBtn.click();

    await cartPage.isOpened();
    await cartPage.checkoutBtn.click();

    await checkoutPage.isOpened();

    await checkoutPage.checkoutForm
      .input("firstname")
      .setValue(checkoutData.firstname);
    await checkoutPage.checkoutForm
      .input("lastname")
      .setValue(checkoutData.lastname);

    logger.info("submitting checkout form without postal code");

    await checkoutPage.checkoutForm.continueBtn.click();

    await expect(checkoutPage.checkoutForm.errorMessage).toHaveText(
      checkoutData.errorMessage,
    );

    logger.info(
      `correct checkout error displayed: ${checkoutData.errorMessage}`,
    );
  });
});
