/**
 * Central test data file.
 * Keeping URLs, credentials, and product names here makes tests easy to read and update.
 */

export const TEST_DATA = {
  baseUrl: 'https://sauce-demo.myshopify.com/',

  // Valid customer account for https://sauce-demo.myshopify.com/
  validUser: {
    email: 'mvathul800@gmail.com',
    password: 'Athul@10',
  },

  // Invalid credentials used for negative login testing
  invalidUser: {
    email: 'wrong-user@example.com',
    password: 'WrongPassword123',
  },

  // Known products available on the store
  products: {
    greyJacket: 'Grey jacket',
    noirJacket: 'Noir jacket',
    stripedTop: 'Striped top',
  },
};
