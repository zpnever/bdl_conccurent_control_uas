import os
import kagglehub
import pandas as pd
from sqlalchemy import create_engine

engine = create_engine(
    "mysql+pymysql://root@localhost/bdl_medical_appointment"
)

print("Downloading dataset...")
dataset_path = kagglehub.dataset_download("joniarroba/noshowappointments")

csv_file = os.path.join(dataset_path, "KaggleV2-May-2016.csv")
df = pd.read_csv(csv_file)

print("Dataset loaded")

# ===============================
# CLEANING & COLUMN MAPPING
# ===============================
df.columns = [
    "patientid",
    "appointmentid",
    "gender",
    "scheduledday",
    "appointmentday",
    "age",
    "neighbourhood",
    "scholarship",
    "hipertension",
    "diabetes",
    "alcoholism",
    "handcap",
    "sms_received",
    "no_show"
]

df["scheduledday"] = pd.to_datetime(df["scheduledday"])
df["appointmentday"] = pd.to_datetime(df["appointmentday"])
df["no_show"] = df["no_show"].map({"Yes": True, "No": False})

# buang umur tidak valid
df = df[df["age"] >= 0]

print(df.head())

df.to_sql(
    "appointments",
    con=engine,
    if_exists="append",
    index=False,
    chunksize=1000
)

print("Data berhasil dimasukkan ke MySQL!")
