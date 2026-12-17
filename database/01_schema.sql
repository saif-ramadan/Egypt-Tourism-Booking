
CREATE DATABASE EgyptTourismDB;
GO

USE EgyptTourismDB;
GO

-- 1. Governorates
CREATE TABLE Governorates (
    gov_id INT PRIMARY KEY,
    name_ar NVARCHAR(100) NOT NULL,
    name_en VARCHAR(100) NOT NULL,
    region VARCHAR(50) NOT NULL,
    description NVARCHAR(MAX) NULL
);

-- 2. Attractions
CREATE TABLE Attractions (
    attraction_id INT PRIMARY KEY,
    gov_id INT NOT NULL,
    name_ar NVARCHAR(150) NOT NULL,
    name_en VARCHAR(150) NOT NULL,
    category VARCHAR(50) NOT NULL,
    description NVARCHAR(MAX) NULL,
    opening_hours VARCHAR(100) NULL,
    location NVARCHAR(255) NULL,
    CONSTRAINT FK_Attractions_Gov FOREIGN KEY (gov_id) REFERENCES Governorates(gov_id)
);

-- 3. Tour_Packages
CREATE TABLE Tour_Packages (
    package_id INT PRIMARY KEY,
    title NVARCHAR(150) NOT NULL,
    duration_days INT NOT NULL,
    base_price_egp DECIMAL(10,2) NOT NULL,
    base_price_usd DECIMAL(10,2) NOT NULL
);

-- 4. Package_Attractions
CREATE TABLE Package_Attractions (
    package_id INT NOT NULL,
    attraction_id INT NOT NULL,
    CONSTRAINT PK_Package_Attractions PRIMARY KEY (package_id, attraction_id),
    CONSTRAINT FK_PA_Package FOREIGN KEY (package_id) REFERENCES Tour_Packages(package_id),
    CONSTRAINT FK_PA_Attraction FOREIGN KEY (attraction_id) REFERENCES Attractions(attraction_id)
);

-- 5. Users
CREATE TABLE Users (
    user_id INT PRIMARY KEY,
    full_name NVARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    phone VARCHAR(30) NOT NULL,
    nationality VARCHAR(50) NOT NULL,
    role VARCHAR(20) NOT NULL,
    created_at DATETIME NULL
);

-- 6. Tour_Guides
CREATE TABLE Tour_Guides (
    guide_id INT PRIMARY KEY,
    user_id INT NOT NULL UNIQUE,
    languages_spoken VARCHAR(200) NOT NULL,
    bio NVARCHAR(MAX) NULL,
    rating_avg DECIMAL(3,2) NULL,
    daily_rate DECIMAL(10,2) NOT NULL,
    CONSTRAINT FK_Guides_Users FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

-- 7. Tour_Schedules
CREATE TABLE Tour_Schedules (
    schedule_id INT PRIMARY KEY,
    package_id INT NOT NULL,
    guide_id INT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    max_capacity INT NOT NULL,
    available_seats INT NOT NULL,
    status VARCHAR(20) NOT NULL,
    CONSTRAINT FK_Schedules_Package FOREIGN KEY (package_id) REFERENCES Tour_Packages(package_id),
    CONSTRAINT FK_Schedules_Guide FOREIGN KEY (guide_id) REFERENCES Tour_Guides(guide_id)
);

-- 8. Bookings
CREATE TABLE Bookings (
    booking_id INT PRIMARY KEY,
    booking_reference VARCHAR(25) NOT NULL UNIQUE,
    user_id INT NOT NULL,
    schedule_id INT NOT NULL,
    booking_date DATETIME NULL,
    num_adults INT NOT NULL,
    num_children INT NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    currency VARCHAR(3) NOT NULL,
    booking_status VARCHAR(20) NOT NULL,
    CONSTRAINT FK_Bookings_User FOREIGN KEY (user_id) REFERENCES Users(user_id),
    CONSTRAINT FK_Bookings_Schedule FOREIGN KEY (schedule_id) REFERENCES Tour_Schedules(schedule_id)
);

-- 9. Booking_Travelers
CREATE TABLE Booking_Travelers (
    traveler_id INT PRIMARY KEY,
    booking_id INT NOT NULL,
    full_name NVARCHAR(150) NOT NULL,
    national_id VARCHAR(50) NULL,
    passport VARCHAR(50) NULL,
    age_group VARCHAR(10) NOT NULL,
    CONSTRAINT FK_Travelers_Booking FOREIGN KEY (booking_id) REFERENCES Bookings(booking_id)
);
GO


select * from  Booking_Travelers