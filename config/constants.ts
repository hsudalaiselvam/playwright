/**
 * Application-wide constants for UI and API automation.
 */
export const UIConstants = {
  routes: {
    inventory: '/inventory.html',
    cart: '/cart.html',
    checkoutStepOne: '/checkout-step-one.html',
    checkoutStepTwo: '/checkout-step-two.html',
    checkoutComplete: '/checkout-complete.html',
  },
  messages: {
    lockedOutError:
      'Epic sadface: Sorry, this user has been locked out.',
    invalidCredentials:
      'Epic sadface: Username and password do not match any user in this service',
    requiredUsername: 'Epic sadface: Username is required',
    requiredPassword: 'Epic sadface: Password is required',
    checkoutCompleteHeader: 'Thank you for your order!',
  },
  productNames: {
    backpack: 'Sauce Labs Backpack',
    bikeLight: 'Sauce Labs Bike Light',
    boltTShirt: 'Sauce Labs Bolt T-Shirt',
  },
} as const;

export const APIConstants = {
  endpoints: {
    books: '/books',
    orders: '/orders',
    apiClients: '/api-clients/',
    orderById: (orderId: string) => `/orders/${orderId}`,
  },
  statusCodes: {
    ok: 200,
    created: 201,
    noContent: 204,
    badRequest: 400,
    unauthorized: 401,
    notFound: 404,
  },
} as const;
