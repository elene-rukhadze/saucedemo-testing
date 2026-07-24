const loginData = [
  {
    title: "login with empty username and password produces error",
    username: "",
    password: "",
    shouldPass: false,
    errorMessage: "Epic sadface: Username is required",
  },
  {
    title: "login with username only produces password error",
    username: "standard_user",
    password: "",
    shouldPass: false,
    errorMessage: "Epic sadface: Password is required",
  },
  {
    title: "login should be successful for standard user",
    username: "standard_user",
    password: "secret_sauce",
    shouldPass: true,
  },
  {
    title: "login should be successful for performance glitch user",
    username: "performance_glitch_user",
    password: "secret_sauce",
    shouldPass: true,
  },
];

module.exports = loginData;
