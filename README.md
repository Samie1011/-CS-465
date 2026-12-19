# -CS-465

Travlr Getaways is a MEAN-stack project with a customer-facing travel website and a separate Angular administrator application. Customers can browse available travel packages, while authorized administrators can sign in and manage trip listings. This project demonstrates MVC architecture, dynamic templates, RESTful APIs, MongoDB integration, reusable UI components, and JWT-based authentication.

## Technology Stack

- **MongoDB and Mongoose:** NoSQL data storage and document schemas for trips and administrator users.
- **Express and Node.js:** Server-side routes, controllers, Handlebars (HBS) views, and RESTful endpoints.
- **Angular and TypeScript:** An interactive single-page administrator interface built with reusable components and services.
- **Bootstrap:** Responsive styling for the administrator interface.
- **Postman:** API and authentication testing.

## Architecture

### How do Express HTML, JavaScript, and the SPA compare?

The customer-facing website uses Express with a Model-View-Controller (MVC) design. Express routes handle browser requests, controllers retrieve trip information, and Handlebars templates generate HTML on the server. JavaScript handles the application logic and communication with MongoDB. This approach works well for displaying travel information through server-rendered pages.

The Angular administrator site is a single-page application (SPA). It uses TypeScript, HTML templates, components, and services to update the interface without reloading the entire page after every action. For example, the trip listing displays reusable Trip Card components, while separate Add Trip and Edit Trip components handle administrative forms. Express and Angular serve different purposes, but both use the same trip data through the backend.

### Why did the backend use NoSQL MongoDB?

MongoDB stores information as flexible, JSON-like documents, which fits the trip data used in Travlr Getaways. Each trip contains fields such as its code, name, duration, start date, resort, price, image, and description. Mongoose provides schemas, validation, and methods for querying or updating those documents. Using MongoDB made it practical to connect trip information to Express and return it to Angular through the API without maintaining separate sets of hardcoded trip cards.

## Functionality

### How is JSON different from JavaScript, and how does it connect the frontend and backend?

JavaScript is a programming language used to write application logic, while JSON (JavaScript Object Notation) is a text-based format for representing and exchanging data. JSON does not contain executable functions or application behavior. The Express API returns trip records as JSON, and Angular's HTTP service receives that data and displays it in the administrator interface. Angular also sends JSON in POST and PUT requests when an administrator adds or updates a trip. JSON therefore provides a shared data format across the frontend, backend, and database access layers.

## Administrator Account Setup

The Travlr Getaways administrator account must be created in the local MongoDB database before logging into the Angular administrator application.

1. Install the project dependencies and ensure the MongoDB server is running.
2. Create a `.env` file in the root project directory containing the following variables:

   ```env
   JWT_SECRET=your_secure_secret_key
   ADMIN_EMAIL=admin@travlr.local
   ADMIN_PASSWORD=your_chosen_password
   ```

3. Run the following command from the root project directory:

   ```bash
   node create-test-admin.js
   ```

4. Once the script successfully creates the account, start the Express server and Angular application.

5. Log in using the administrator email and the password specified in the `.env` file.

**Note:** The `.env` file is excluded from version control to protect credentials. The administrator setup script creates the necessary user record in the local MongoDB database using the application's existing password-hashing functionality.

### What did I refactor, and why are reusable UI components helpful?

I refactored the original static travel page into an Express MVC application with Handlebars templates. Later, the customer-facing travel controller was updated to read trips from MongoDB instead of relying on the original local JSON file. On the administrator side, I separated the trip listing, trip cards, add form, edit form, and login form into Angular components. I also moved HTTP requests into services and reused a `loadTrips()` method to refresh the cards after changes. These improvements reduced duplicated code, kept each component focused on one responsibility, and made the application easier to maintain, debug, and extend.

## Testing and Security

### How did I test API methods, endpoints, and authentication?

I used Postman to test the API's request and response behavior. GET requests retrieve one or more trips; POST creates a trip; PUT updates a trip; and DELETE removes a trip. I checked HTTP status codes and response data, including successful requests and expected errors such as 400 (invalid input), 401 (unauthorized), and 404 (not found). I also tested the Angular interface by adding and editing trips and refreshing the browser to confirm the changes were saved in MongoDB.

In the final security module, I added an administrator login backed by a Mongoose User model. Passwords are checked against salted hashes rather than stored as plain text. A successful login returns a signed JSON Web Token (JWT), which Angular sends in the Authorization header for protected requests. Express middleware checks the token before allowing POST, PUT, or DELETE operations on trips; GET requests remain public. In Postman, a trip-creation request without a token returned 401, while an authenticated request returned 201. I also tested authenticated deletion and confirmed that the login form and trip-management features worked in the browser. Debugging CORS issues, Angular change detection, incorrect routes, and token placement helped me understand how to isolate problems across the application layers.

## Reflection

### How has this course supported my professional goals?

My goal is to begin a career as a software engineer or full-stack developer. Before this course, I had experience with programming languages and individual projects, but I wanted more practice connecting an entire application from the user interface to the database. Building Travlr Getaways gave me hands-on experience with Node.js, Express, Angular, TypeScript, MongoDB, Mongoose, RESTful APIs, Git, and Postman. I also gained experience designing MVC architecture, building reusable components, troubleshooting integrations, and adding login security.

The most valuable part of the course was learning how to investigate problems instead of only trying to make the code run. I worked through syntax errors, CORS restrictions, data-display issues, API authentication failures, and database testing. These are skills I can apply to real software development work. The finished project gives me an example to discuss with employers, and it has increased my confidence in continuing to develop independent, end-to-end applications.

## Project Structure

```text
app_server/      Express routes, controllers, and Handlebars views
app_api/         Trip and user models, API controllers, routes, and JWT middleware
app_admin/       Angular administrator application, components, and services
public/          Customer-facing static assets and pages
data/            Sample trip data for database seeding
app.js           Main Express application configuration
```

## Running Locally

**Prerequisites:** Node.js, npm, and a running local MongoDB server.

1. From the repository root, install backend dependencies with `npm install`.
2. Create a local `.env` file in the repository root with a strong, randomly generated `JWT_SECRET` value. Do **not** commit `.env` or any credentials to GitHub.
3. If you need sample trip records, run `node app_api/models/seed.js` from the repository root. **Warning:** This script deletes all existing trip documents before inserting the sample trips in `data/trips.json`; do not run it against a database whose records you want to preserve.
4. Start Express with `npm start`. The customer travel page is at `http://localhost:3000/travel`, and the API is under `http://localhost:3000/api`.
5. In a second terminal, run `cd app_admin`, `npm install`, and `npm start`. The Angular administrator application is at `http://localhost:4200`.

Administrator login requires a previously provisioned user in the local MongoDB database. This repository does not expose a public user-registration endpoint or include an administrator password or JWT secret. The code ZIP also does not contain the local MongoDB records.

## API Endpoints

| Method | Endpoint | Purpose | Access |
| --- | --- | --- | --- |
| GET | `/api/trips` | Retrieve all trips | Public |
| GET | `/api/trips/:tripCode` | Retrieve one trip | Public |
| POST | `/api/trips` | Add a trip | JWT required |
| PUT | `/api/trips/:tripCode` | Update a trip | JWT required |
| DELETE | `/api/trips/:tripCode` | Delete a trip | JWT required |
| POST | `/api/login` | Authenticate administrator and return JWT | Public |

## Current Scope and Future Improvements

This course project implements travel-package browsing, administrator trip management, and secured administrative API operations. Customer self-registration, trip search filters, reservation booking, itinerary management, and customer-account administration were part of the broader client scenario but are **not implemented** in the current application. Those would be logical next features, along with stronger production deployment controls, automated tests, improved date formatting, and continued dependency-security maintenance.
