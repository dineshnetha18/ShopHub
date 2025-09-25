# Mini E-Commerce Frontend

## Project Overview
This project implements a simplified, real-world e-commerce frontend application using React.js with JSX, Tailwind CSS, Redux Toolkit, React Router, and React Query.

## Features Implemented

- **Home Page**
  - Static hero banner or image carousel
  - Featured categories grid
  - Trending products section with reusable product cards

- **Product Listing Page (PLP)**
  - Filter by category, brand, price range, and rating
  - Sort by relevance, price low to high, newest
  - Pagination or infinite scrolling
  - Client-side search bar for products

- **Product Detail Page (PDP)**
  - Image carousel with minimum 3 images
  - Variant selectors for color and size
  - Quantity selector with add to cart functionality
  - Wishlist toggle button
  - Similar products carousel

- **Cart Page**
  - Product overview with quantity control and removal
  - Apply promo code with fake discount logic
  - Price breakdown including MRP, discount, tax, and total
  - Mobile sticky checkout bar

- **Checkout Modal (Optional)**
  - Dummy form collecting Name, Email, Address, etc.
  - On submit shows success message

## API Data
Utilized [DummyJSON](https://dummyjson.com) endpoints for products, product details, categories, carts, and promo codes. LocalStorage used for cart and wishlist persistence.

## Tech Stack
- React.js with JSX
- Tailwind CSS
- Redux Toolkit for state management
- React Router for routing
- React Query for API data fetching and caching
- Mobile-first responsive design

## Folder Structure
- `src/components/` — reusable UI components
- `src/pages/` — page views and routes
- `src/store/` — Redux slices and store setup
- `src/hooks/` — custom hooks
- `src/services/` — API call abstractions

## Getting Started
1. Install dependencies: `npm install`
2. Run development server: `npm run dev`
3. Open `http://localhost:8080` to view the app

## Design Choices
- Clean, modular component-driven architecture
- Reusable components for product cards, carousels, and filters
- Tailwind CSS for utility-first styling and easy theme customization
- Redux Toolkit to manage cart, filter, and wishlist states efficiently
- React Query for robust API handling with caching and loading states
- Persistent cart and wishlist via LocalStorage
- Responsive layouts for mobile and desktop usability

---