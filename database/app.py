from datetime import datetime
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pyodbc

app = FastAPI()

# السماح للـ HTML إنه يبعت requests للـ API من غير مشاكل CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# إعداد الاتصال بـ SQL Server
def get_connection():
    return pyodbc.connect(
        "DRIVER={ODBC Driver 17 for SQL Server};"
        "SERVER=localhost;"
        "DATABASE=EgyptTourismDB;"
        "Trusted_Connection=yes;"
    )

# شكل البيانات اللي هتيجي من الفورم
class BookingRequest(BaseModel):
    full_name: str
    email: str
    phone: str
    nationality: str
    national_id: str | None = None
    passport: str | None = None
    schedule_id: int
    num_adults: int
    num_children: int = 0

@app.post("/api/bookings")
def create_booking(data: BookingRequest):
    conn = None
    try:
        conn = get_connection()
        cursor = conn.cursor()

        # 1. التحقق من الميعاد والمقاعد المتاحة وسعر الباقة
        cursor.execute("""
            SELECT ts.available_seats, ts.status, tp.base_price_egp, tp.base_price_usd
            FROM Tour_Schedules ts
            JOIN Tour_Packages tp ON ts.package_id = tp.package_id
            WHERE ts.schedule_id = ?
        """, (data.schedule_id,))
        schedule = cursor.fetchone()

        if not schedule:
            raise HTTPException(status_code=404, detail="Schedule not found.")

        available_seats, status, price_egp, price_usd = schedule
        total_pax = data.num_adults + data.num_children

        if total_pax <= 0:
            raise HTTPException(status_code=400, detail="Number of travelers must be at least 1.")

        if status != "Open" or available_seats < total_pax:
            raise HTTPException(status_code=400, detail="Not enough available seats.")

        # 2. التحقق لو العميل مسجل قبل كده بالإيميل، لو لأ نضيفه في Users
        cursor.execute("SELECT user_id FROM Users WHERE email = ?", (data.email.strip(),))
        user_row = cursor.fetchone()

        if user_row:
            user_id = user_row[0]
        else:
            cursor.execute("SELECT ISNULL(MAX(user_id), 0) + 1 FROM Users")
            user_id = cursor.fetchone()[0]
            cursor.execute("""
                INSERT INTO Users (user_id, full_name, email, phone, nationality, role, created_at)
                VALUES (?, ?, ?, ?, ?, 'Customer', GETDATE())
            """, (user_id, data.full_name.strip(), data.email.strip(), data.phone.strip(), data.nationality.strip()))

        # 3. حساب السعر والعملة أوتوماتيك حسب الجنسية
        price_egp = float(price_egp)
        price_usd = float(price_usd)

        is_egyptian = data.nationality.strip().lower() in ["egyptian", "egypt", "مصري"]
        if is_egyptian:
            currency = "EGP"
            total_amount = round((data.num_adults * price_egp) + (data.num_children * price_egp * 0.5), 2)
        else:
            currency = "USD"
            total_amount = round((data.num_adults * price_usd) + (data.num_children * price_usd * 0.5), 2)

        # 4. إضافة الحجز في جدول Bookings
        cursor.execute("SELECT ISNULL(MAX(booking_id), 0) + 1 FROM Bookings")
        booking_id = cursor.fetchone()[0]

        # توليد كود حجز فريد ومضمون 100% إنه مش هيتكرر
        ref_num = booking_id
        booking_ref = f"EG-{datetime.now().year}-{ref_num:05d}"
        while True:
            cursor.execute("SELECT 1 FROM Bookings WHERE booking_reference = ?", (booking_ref,))
            if not cursor.fetchone():
                break
            ref_num += 1
            booking_ref = f"EG-{datetime.now().year}-{ref_num:05d}"

        cursor.execute("""
            INSERT INTO Bookings (
                booking_id, booking_reference, user_id, schedule_id, booking_date,
                num_adults, num_children, total_amount, currency, booking_status
            )
            VALUES (?, ?, ?, ?, GETDATE(), ?, ?, ?, ?, 'Confirmed')
        """, (
            booking_id, booking_ref, user_id, data.schedule_id,
            data.num_adults, data.num_children, total_amount, currency
        ))

        # 5. إضافة بيانات المسافر في جدول Booking_Travelers
        nat_id = data.national_id.strip() if (is_egyptian and data.national_id) else None
        passport_no = data.passport.strip() if (not is_egyptian and data.passport) else None

        cursor.execute("SELECT ISNULL(MAX(traveler_id), 0) + 1 FROM Booking_Travelers")
        traveler_id = cursor.fetchone()[0]
        cursor.execute("""
            INSERT INTO Booking_Travelers (traveler_id, booking_id, full_name, national_id, passport, age_group)
            VALUES (?, ?, ?, ?, ?, 'Adult')
        """, (traveler_id, booking_id, data.full_name.strip(), nat_id, passport_no))

        # 6. تحديث المقاعد المتاحة في Tour_Schedules
        # (لو إنت عامل Trigger في 01_schema.sql بيخصم المقاعد أوتوماتيك، امسح الاستعلام ده عشان ميخصمش مرتين)
        new_seats = available_seats - total_pax
        new_status = "Full" if new_seats == 0 else "Open"
        cursor.execute("""
            UPDATE Tour_Schedules
            SET available_seats = ?, status = ?
            WHERE schedule_id = ?
        """, (new_seats, new_status, data.schedule_id))

        conn.commit()

        return {
            "message": "Booking created successfully!",
            "booking_reference": booking_ref,
            "total_amount": total_amount,
            "currency": currency,
            "status": "Confirmed"
        }

    except HTTPException:
        if conn:
            conn.rollback()
        raise
    except Exception as e:
        if conn:
            conn.rollback()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        if conn:
            conn.close()

# Endpoint إضافية للاستعلام عن الحجز بـ booking_reference
@app.get("/api/bookings/{reference}")
def get_booking(reference: str):
    conn = None
    try:
        conn = get_connection()
        cursor = conn.cursor()
        cursor.execute("""
            SELECT b.booking_reference, u.full_name, tp.title, ts.start_date,
                   b.num_adults, b.num_children, b.total_amount, b.currency, b.booking_status
            FROM Bookings b
            JOIN Users u ON b.user_id = u.user_id
            JOIN Tour_Schedules ts ON b.schedule_id = ts.schedule_id
            JOIN Tour_Packages tp ON ts.package_id = tp.package_id
            WHERE b.booking_reference = ?
        """, (reference,))
        row = cursor.fetchone()

        if not row:
            raise HTTPException(status_code=404, detail="Booking reference not found.")

        return {
            "booking_reference": row[0],
            "customer_name": row[1],
            "package_title": row[2],
            "start_date": str(row[3]),
            "num_adults": row[4],
            "num_children": row[5],
            "total_amount": float(row[6]),
            "currency": row[7],
            "booking_status": row[8],
        }
    finally:
        if conn:
            conn.close()