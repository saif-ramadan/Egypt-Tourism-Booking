
USE EgyptTourismDB;
GO

-- View 1: schedules that can still be booked
CREATE OR ALTER VIEW vw_Available_Schedules AS
SELECT ts.schedule_id, tp.title, ts.start_date, ts.end_date,
       ts.available_seats, tp.base_price_egp, tp.base_price_usd
FROM Tour_Schedules ts
JOIN Tour_Packages tp ON tp.package_id = ts.package_id
WHERE ts.status = 'Open'
  AND ts.available_seats > 0;
GO

-- View 2: booking details (customer + package)
CREATE OR ALTER VIEW vw_Booking_Details AS
SELECT b.booking_id, b.booking_reference, u.full_name AS customer,
       u.nationality, tp.title AS package_title, ts.start_date,
       b.num_adults, b.num_children, b.total_amount, b.currency,
       b.booking_status
FROM Bookings b
JOIN Users u           ON u.user_id     = b.user_id
JOIN Tour_Schedules ts ON ts.schedule_id = b.schedule_id
JOIN Tour_Packages tp  ON tp.package_id  = ts.package_id;
GO

-- View 3: revenue per package and currency
CREATE OR ALTER VIEW vw_Revenue_By_Package AS
SELECT tp.title, b.currency,
       COUNT(*) AS bookings_count,
       SUM(b.total_amount) AS revenue
FROM Bookings b
JOIN Tour_Schedules ts ON ts.schedule_id = b.schedule_id
JOIN Tour_Packages tp  ON tp.package_id  = ts.package_id
WHERE b.booking_status IN ('Confirmed', 'Completed')
GROUP BY tp.title, b.currency;
GO
-----------------------------------------------

-- Q1: number of attractions in each governorate
SELECT g.name_en AS governorate, COUNT(*) AS attractions_count
FROM Attractions a
JOIN Governorates g ON g.gov_id = a.gov_id
GROUP BY g.name_en
ORDER BY attractions_count DESC;

-- Q2: packages that include the Pyramids
SELECT tp.title, tp.base_price_egp
FROM Tour_Packages tp
JOIN Package_Attractions pa ON pa.package_id = tp.package_id
JOIN Attractions a          ON a.attraction_id = pa.attraction_id
WHERE a.name_en LIKE '%Pyramids%';

-- Q3: number of bookings for each status
SELECT booking_status, COUNT(*) AS total
FROM Bookings
GROUP BY booking_status;

-- Q4: total revenue for each currency
SELECT currency, SUM(total_amount) AS total_revenue
FROM Bookings
WHERE booking_status IN ('Confirmed', 'Completed')
GROUP BY currency;

-- Q5: top 5 packages by revenue (USD)
SELECT TOP 5 title, bookings_count, revenue
FROM vw_Revenue_By_Package
WHERE currency = 'USD'
ORDER BY revenue DESC;

-- Q6: schedules with 3 seats or fewer left
SELECT schedule_id, title, start_date, available_seats
FROM vw_Available_Schedules
WHERE available_seats <= 3
ORDER BY available_seats;

-- Q7: top 10 customers by number of bookings
SELECT TOP 10 u.full_name, u.nationality, COUNT(*) AS bookings_count
FROM Bookings b
JOIN Users u ON u.user_id = b.user_id
GROUP BY u.full_name, u.nationality
ORDER BY bookings_count DESC;