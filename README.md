AURELIA — Boutique Hotel
AURELIA is a fictional boutique hotel website concept inspired by Mediterranean architecture, natural materials and understated luxury. The project demonstrates a multi-page hotel experience with accommodation discovery and a simulated reservation flow.

A contemporary Mediterranean escape.
Overview
The website presents AURELIA as a premium boutique hotel through an editorial visual direction, warm neutral colours, elegant typography and large-format photography. Visitors can explore the hotel, browse three accommodation types, view room details and complete a front-end demonstration reservation.
Pages
Page	File	Description
Home	index.html	Hotel introduction, experience, dining, wellness and availability form
Rooms & Suites	rooms.html	Accommodation catalogue with category filtering and sorting
Room Details	room.html	Dynamic room detail page for Deluxe Room, Sea View Suite and Private Villa
Reservations	booking.html	Reservation form, guest details, stay summary and demo confirmation
Features
- Responsive multi-page layout for desktop, tablet and mobile
- Mobile navigation menu
- Hotel landing page with editorial sections
- Accommodation catalogue with category filters
- Room sorting by floor area
- Dynamic room details selected through URL parameters
- Room image gallery with selectable thumbnails
- Room-specific guest capacity limits
- Date validation for check-in and check-out
- Reservation summary that updates when selections change
- Guest information form with client-side validation
- Demonstration reservation confirmation with a generated reference
- Accessible labels, focus states and reduced-motion support
Tech Stack
- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts: Cormorant Garamond and Inter
- WebP images
No frontend framework, package manager or build step is required.
Design Direction
Visual style: Mediterranean luxury, contemporary boutique hospitality and editorial minimalism.

Colour palette:
- Warm Ivory — #F5F1EA
- Soft Beige — #E7DED2
- Sand — #D8C8B3
- Deep Olive — #343B32
- Stone — #A69B8B
- Charcoal — #242321
Typography:
- Cormorant Garamond — headings and display typography
- Inter — body text and interface elements
Project Structure
aurelia-hotel/
├── index.html
├── rooms.html
├── room.html
├── booking.html
├── README.md
├── css/
│   ├── style.css
│   ├── responsive.css
│   ├── rooms.css
│   ├── room.css
│   └── booking.css
├── js/
│   ├── main.js
│   ├── rooms.js
│   ├── room.js
│   └── booking.js
└── images/
    ├── favicon.webp
    ├── hero-hotel.webp
    ├── about-hotel.webp
    ├── experience-pool.webp
    ├── room-deluxe.webp
    ├── room-suite.webp
    ├── room-villa.webp
    ├── dining.webp
    └── spa.webp
Run Locally
1. Clone or download the repository.
2. Open the project folder in a code editor.
3. Run index.html using a local development server, such as the VS Code Live Server extension.
4. Explore the pages and test the room filters, room details and reservation flow.
The site is static and can also be hosted using GitHub Pages.
Demo Limitations
AURELIA is a portfolio demonstration, not a production hotel reservation system.
- Room availability is not connected to a live inventory or booking database.
- Reservation details are validated and processed only in the browser.
- No personal information is transmitted to a server or saved as a real booking.
- The confirmation reference is generated locally for demonstration purposes only.
- No payment processing, booking management or email confirmation is implemented.
- Room descriptions, hotel identity and accommodation details are fictional.
Do not use the demonstration form to submit real personal or payment information.
Project Purpose
This project was created to demonstrate frontend development, responsive interface design, JavaScript interactions, dynamic content rendering and the construction of a multi-page hospitality website.
AURELIA — Boutique Hotel
A frontend portfolio concept by VEXORA.