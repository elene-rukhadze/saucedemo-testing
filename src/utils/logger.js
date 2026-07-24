const getLogger = require("@wdio/logger").default;

const logger = getLogger("tests");

logger.setLevel("info");

module.exports = logger;
