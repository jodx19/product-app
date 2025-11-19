# ProductsApp

A modern e-commerce web application built with Angular, featuring product browsing, shopping cart management, and user authentication.

## Features

- **User Authentication**: Register and login functionality with form validation.
- **Product Browsing**: Paginated list of products fetched from DummyJSON API.
- **Product Details**: Detailed view of individual products with discount calculations.
- **Shopping Cart**: Add, update quantities, remove items, and clear cart.
- **Checkout Process**: Simulated checkout with success confirmation.
- **Responsive Design**: Built with Bootstrap for mobile-friendly UI.
- **Navigation**: Dynamic navbar showing cart item count.

## Technologies Used

- **Frontend**: Angular 20
- **Styling**: Bootstrap 5, Bootstrap Icons
- **HTTP Client**: RxJS for API calls
- **API**: DummyJSON for product data

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd products-app
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   ng serve
   ```

4. Open your browser and navigate to `http://localhost:4200`.

## Usage

- Register or login to access the app.
- Browse products on the main page with pagination.
- Click on a product to view details and add to cart.
- Manage your cart: update quantities, remove items, or clear the cart.
- Proceed to checkout when ready.

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── navbar/
│   │   ├── pagination/
│   │   └── product-card/
│   ├── core/
│   │   ├── auth.ts
│   │   ├── CartService.ts
│   │   └── ProductsService.ts
│   ├── pages/
│   │   ├── cart/
│   │   ├── checkout/
│   │   ├── login/
│   │   ├── not-found/
│   │   ├── product-details/
│   │   ├── products/
│   │   └── register/
│   ├── shared/
│   │   └── discount-pipe.ts
│   ├── app.component.ts
│   ├── app.config.ts
│   ├── app.routes.ts
│   └── app.html
├── core/
│   ├── CartService.ts
│   └── ProductsService.ts
├── model/
│   ├── cart-item.ts
│   └── product.ts
└── styles.css
```

## Contributing

Contributions are welcome! Please fork the repository and submit a pull request.

## License

This project is licensed under the MIT License.
