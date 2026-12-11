# Boutique BDA — Fashion Storefront

A responsive front-end storefront concept for **Boutique BDA**, presenting fashion, footwear, and accessories for men and women.

> **Brand statement:** More than selling products, we offer self-esteem.

## Project Overview

This project is a static e-commerce showcase built with HTML, CSS, and vanilla JavaScript. It introduces the Boutique BDA brand, displays selected product imagery, and provides contact and newsletter demonstration interfaces.

## Objectives

- Present the Boutique BDA visual identity.
- Showcase the original product photography and collections.
- Provide a responsive browsing experience.
- Make the displayed products searchable.
- Organize the codebase for easier maintenance and future development.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Font Awesome 6.5.2 (local distribution)
- Google Fonts (DM Sans and Playfair Display)

## Features

- Responsive navigation for desktop and mobile.
- Rotating hero carousel with manual controls.
- Men's and women's product showcase.
- Client-side product search by displayed category and keywords.
- Newsletter modal with email validation.
- Contact links and social media links.
- Original product images and videos retained in the repository.

## Project Structure

```text
Comercio/
├── index.html
├── README.md
├── .gitignore
├── assets/
│   ├── images/
│   │   ├── logo/
│   │   ├── products/
│   │   │   ├── men/
│   │   │   ├── women/
│   │   │   ├── shirts/
│   │   │   └── bags/
│   │   └── partners/
│   ├── videos/
│   └── icons/fontawesome/
│       ├── icone/
│       └── webfonts/
├── css/
│   ├── main.css
│   ├── header.css
│   ├── products.css
│   ├── newsletter.css
│   └── footer.css
├── js/
│   ├── main.js
│   ├── carousel.js
│   ├── search.js
│   └── newsletter.js
└── .github/workflows/ci.yml
```

## Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/DanielCDA/Comercio.git
   ```
2. Open the project directory.
3. Open `index.html` in a browser, or run it with the VS Code Live Server extension.

No build process or package installation is required.

## Forms and Data

The newsletter form validates an email address in the browser only. It does not transmit, store, or subscribe the visitor to a mailing list. Product search filters the product cards present on the page; it is not connected to a product database. There is no checkout, payment gateway, or order-management backend.

## Project Status

Static front-end demonstration. The interface and client-side interactions are implemented; backend commerce and subscription services are not part of this repository.

## Future Improvements

- Connect product listings to a managed catalogue.
- Add product detail pages, prices, and availability from verified store data.
- Integrate a secure newsletter provider with consent management.
- Add cart, checkout, and order workflows through a trusted backend.
- Add automated accessibility and browser tests.

## Original Assets

The existing Boutique BDA logo, product photography, partner image, videos, and local Font Awesome files have been retained and reorganized under `assets/`.

## Author

**DanielCDA** — [GitHub profile](https://github.com/DanielCDA)
