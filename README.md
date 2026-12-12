# Task-19--laundry-Booking-Services
A responsive laundry service booking web app built with vanilla HTML, CSS, and JavaScript. Features an interactive service browser with Add/Skip controls, real-time DOM cart updates, automatic INR price calculation, and form validation.
LAUNDRY SERVICE BOOKING WEB APP

===============================



A modern, responsive frontend web application for browsing and booking laundry services, built with vanilla HTML5, CSS3, and JavaScript (DOM Manipulation).



FEATURES

--------

* Interactive Service Browser: Browse through six laundry services (Dry Cleaning, Leather & Suede Cleaning, Ironing, Wedding Dress Cleaning, Wash And Fold, and Stain Removal) using Add Item and Skip Item buttons.

* Real-Time Cart & Total Calculation: Automatically assigns serial numbers (S.No), renders selected services in a dynamic cart table, and updates the live Total Amount in INR (₹).

* Smart Booking Validation:

  - Displays an inline error alert if a user attempts to book with an empty cart.

  - Dynamically enables the Book Now button once at least one service is added.

  - Validates customer contact fields (Full Name, Email ID, Phone Number) and shows a confirmation message before resetting the session.

* Clean, Responsive UI: Built with CSS Grid and Flexbox to transition smoothly from a two-column desktop dashboard to a single-column mobile layout.



TECH STACK

----------

* HTML5 - Semantic markup and accessible form structure

* CSS3 - Custom CSS variables, Grid, Flexbox, and modern card styling

* JavaScript (ES6+) - State management, dynamic DOM rendering, and event handling



PROJECT STRUCTURE

-----------------

laundry-service-booking-app/

|-- index.html   (Main application markup, cart table, and booking form)

|-- style.css    (Dashboard layout, color variables, and responsive styles)

|-- script.js    (Service catalog data, cart state logic, and validation)

|-- README.txt   (Plain-text project documentation)



GETTING STARTED

---------------

1. Clone the repository:

   git clone https://github.com/YOUR_USERNAME/laundry-service-booking-app.git



2. Navigate to the project directory:

   cd laundry-service-booking-app



3. Run the app:

   Open index.html directly in your browser (or use the Live Server extension in VS Code).



FUTURE ENHANCEMENTS

-------------------

* Add quantity controls (+ / -) and a remove-item button inside the cart table.

* Persist cart items across page reloads using localStorage.

* Integrate an email service (such as EmailJS) to send real booking confirmations.



LICENSE

-------

This project is open-source and available under the MIT License.
