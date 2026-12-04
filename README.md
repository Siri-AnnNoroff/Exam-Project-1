# Online Shop

Front-end for an e-commerce site, built for Noroff Exam Project 1. Users can browse products, register and log in, add products to a cart, and go through checkout. It uses vanilla JavaScript with no frameworks, and the Noroff Online Shop API.

# Links

Live site: https://siri-annnoroff.github.io/Exam-Project-1/
Repository: https://github.com/Siri-AnnNoroff/Exam-Project-1
Figma: desktop: https://www.figma.com/proto/z4yoWqu25NRIeoSbeHnil8/Poject-exam?node-id=158-3238&p=f&viewport=727%2C534%2C0.18&t=6qmW1F1c8IRDPQwh-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=158%3A4554&page-id=158%3A2514

Figma: mobile: https://www.figma.com/proto/z4yoWqu25NRIeoSbeHnil8/Poject-exam?node-id=169-10347&p=f&viewport=-128%2C4821%2C1.51&t=ouQu9intwJEntx4m-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=169%3A10347&page-id=40%3A1431

Style guide: https://www.figma.com/design/z4yoWqu25NRIeoSbeHnil8/Poject-exam?node-id=126-306
Project board: https://github.com/users/Siri-AnnNoroff/projects/6/views/1

# Features

- Product feed with a 3-product carousel, a 12-per-page product grid with pagination, and category filtering
- Product page with price and discount, rating, reviews, tags, and a share button
- Register and login with form validation; the token is stored in localStorage
- "Add to cart" is available only when logged in
- Cart: change quantity, remove an item, clear the cart, see the total
- Checkout: delivery form and payment options (form only, no real payment), then a success page

# Tech

HTML, CSS and vanilla JavaScript. Google Fonts (Cinzel, Schibsted Grotesk) and Font Awesome for icons. Data and authentication from Noroff API. Designed in Figma.

# Using the site

- Registration requires a @stud.noroff.no email, a password of at least 8 characters, and a name containing only letters, numbers and underscores.
- Log in, open a product, and choose "Add to cart". The cart is saved in localStorage.
- The checkout has no payment backend, and the order number on the success page is a placeholder.

# Project structure

index.html product feed
product/ single product page
cart/ checkout/ success/
account/ login.html, register.html
pages/ ordering, returns, privacy, terms, cookies
css/styles.css
js/ one module per page, plus api.js, cart-logic.js, nav.js, toast.js

# AI usage

All AI use is documented in AI_LOG.md and in my reflection report.

# External code and credits

No external code was copied.
Product data and images: Noroff API. Icons: Font Awesome. Fonts: Google Fonts.
