import csv
import os
import pyodbc

# 1. إعداد الاتصال بـ SQL Server
conn = pyodbc.connect(
    "DRIVER={ODBC Driver 17 for SQL Server};"
    "SERVER=localhost;"
    "DATABASE=EgyptTourismDB;"
    "Trusted_Connection=yes;"
)
cursor = conn.cursor()

# 2. المسار الكامل لمجلد ملفات الـ CSV
CSV_DIR = r"D:\FSM\Study\DB\project\Egypt-Tourism-Booking\database\csv_data"

# 3. ترتيب الاستيراد الصح عشان الـ Foreign Keys متضربش
TABLES = [
    "Governorates",
    "Attractions",
    "Tour_Packages",
    "Package_Attractions",
    "Users",
    "Tour_Guides",
    "Tour_Schedules",
    "Bookings",
    "Booking_Travelers",
]

for table in TABLES:
    file_path = os.path.join(CSV_DIR, f"{table}.csv")
    if not os.path.exists(file_path):
        print(f"[SKIP] File not found: {file_path}")
        continue

    with open(file_path, mode="r", encoding="utf-8-sig") as f:
        reader = csv.reader(f)
        headers = next(reader)
        cols = ", ".join(headers)
        placeholders = ", ".join(["?"] * len(headers))
        sql = f"INSERT INTO {table} ({cols}) VALUES ({placeholders})"

        rows = []
        for row in reader:
            # تحويل الخلايا الفاضية إلى None عشان تدخل NULL في SQL Server
            cleaned = [None if val.strip() == "" else val.strip() for val in row]
            rows.append(cleaned)

        if rows:
            cursor.executemany(sql, rows)
            conn.commit()
            print(f"[OK] {table}: inserted {len(rows)} rows.")

cursor.close()
conn.close()
print("\nDone! All CSV files imported successfully.")
