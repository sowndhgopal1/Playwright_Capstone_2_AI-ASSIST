# DemoBlaze Registration, Cart, and Checkout Plan

## Application Overview

Validate registration, authentication, and purchase journeys on DemoBlaze, an open practice store with a live catalog API. Use the existing page and fixture abstractions, unique test accounts, and accessible locators where the site exposes names.

## Test Scenarios

### 1. Registration and Shopping

**Seed:** `tests/seed.spec.ts`

#### 1.1. Register and log in with a new account

**File:** `tests/ui/cart-and-checkout.spec.ts`

**Steps:**
  1. Open the store home page and open Sign up.
    - expect: The Sign up dialog is visible.
  2. Enter a unique username and the test password, then submit the form.
    - expect: The application confirms successful account creation.
  3. Open Log in and submit the same credentials.
    - expect: The welcome message identifies the newly registered username.

#### 1.2. Add a product to the cart

**File:** `tests/ui/cart-and-checkout.spec.ts`

**Steps:**
  1. Open the Samsung galaxy s6 product from the catalog.
    - expect: The product detail heading and price are visible.
  2. Select Add to cart and accept the confirmation.
    - expect: The application confirms the product was added.
  3. Open Cart.
    - expect: The cart contains Samsung galaxy s6 and displays its total.

#### 1.3. Remove a product from the cart

**File:** `tests/ui/cart-and-checkout.spec.ts`

**Steps:**
  1. Add Samsung galaxy s6 to the cart and open Cart.
    - expect: The cart contains one product.
  2. Select Delete for the product.
    - expect: The cart has no product rows.

#### 1.4. Complete a purchase

**File:** `tests/ui/cart-and-checkout.spec.ts`

**Steps:**
  1. Register/log in with a unique test account, add Samsung galaxy s6, and open Cart.
    - expect: The authenticated cart contains the selected product and its total.
  2. Wait for the cart row and total to load, then open Place Order and fill the external test-data checkout details.
    - expect: The order form contains the entered customer and payment fields.
  3. Select Purchase.
    - expect: The confirmation displays the success message and the order amount.
