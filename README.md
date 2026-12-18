# Egypt Tourism Booking Platform

A full-stack tourism and trip booking platform showcasing Egyptian governorates, attractions, curated tour packages, and interactive booking workflows—designed with a relational SQL Server database architecture, a lightweight Python FastAPI middleware layer, and a Power BI analytics dashboard.

## Project Modules & Architecture

1. **Destinations & Attractions (`Destinations & Attractions`)**
   - `Governorates`, `Attractions`, and `Attraction_Media`
   - Connects structured destination data, categories, coordinates, opening hours, entry fees, and gallery media with the web interface.

2. **Tours & Packages (`Tours & Packages`)**
   - `Tour_Packages`, `Package_Itinerary`, and `Tour_Schedules`
   - Supports multi-attraction itineraries, schedules, guide assignments, pricing in EGP/USD, and live seat availability.

3. **Users & Tour Guides (`Users & Tour Guides`)**
   - `Users` and `Tour_Guides`
   - Supports role management, nationality-aware pricing logic, and guide profiles/ratings.

4. **Bookings & Payments (`Bookings & Payments`)**
   - `Bookings`, `Booking_Travelers`, `Payments`, and `Promo_Codes`
   - Handles booking references, traveler details, payment records, promo codes, and transactional consistency.

5. **Engagement & Reviews (`Engagement & Reviews`)**
   - `Reviews` and `Wishlists`
   - Enables user ratings, feedback, and saved attractions/packages.

## Advanced Database & System Features

- **Triggers & Stored Procedures:** Automated seat deduction and status updates (`Open` / `Full`) upon booking confirmation, plus dynamic pricing calculation based on nationality, traveler counts, and promo codes.
- **Indexing & Performance:** Composite indexes on high-query columns (`gov_id` + `category` on attractions; `start_date` + `status` on tour schedules).
- **Audit Logging (`Booking_Audit_Logs`):** Tracks booking status transitions, refunds, timestamps, and change history.
- **Backend Middleware (Python FastAPI):** Lightweight REST API layer connecting the frontend booking form with SQL Server via parameterized queries / stored procedures and auto-generated Swagger docs (`/docs`).
- **Analytics & Reporting (Power BI):** Interactive dashboard visualizing revenue by nationality and currency, top destinations, schedule occupancy rates, and guide ratings.

## Project Structure

```text
tourist_attractions/
├── images/          # Organized governorate & attraction media assets
├── videos/          # Hero/welcome video assets (e.g., welcome_video.mp4)
├── tourist.html     # Main application markup and booking form
├── tourist.css      # Styling, layout, and responsive rules
├── main.js          # Scroll effects, independent gallery sliders, and form logic
├── .gitignore       # Ignored files and future backend/environment artifacts
└── README.md        # Project overview and documentation

## Setup & Running the Backend

1. **Install dependencies:**
   ```bash
   pip install -r requirements.txt

2.Set up the database (SSMS):

Run database/01_schema.sql to create EgyptTourismDB and its tables.

Import the seed CSV data:
   

Bash
python database/import_csv.py

Run the FastAPI server:

Bash
uvicorn database.app:app --reload
API runs at http://127.0.0.1:8000 (Swagger docs at http://127.0.0.1:8000/docs).

Open the booking page:
Open tourist.html in your browser, fill out the form, and click BOOK.