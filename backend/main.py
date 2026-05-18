from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
import requests

import models, schemas, crud
from database import SessionLocal, engine, Base

# ✅ Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="User Management API")

# ================= DB SESSION =================
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ================= SEED DATA =================
def seed_data():
    db = SessionLocal()
    try:
        # prevent duplicate seeding
        if db.query(models.User).first():
            return

        res = requests.get("https://jsonplaceholder.typicode.com/users", timeout=10)
        users = res.json()

        for u in users:
            db_user = models.User(
                name=u.get("name"),
                email=u.get("email"),
                role="User",
                bio="Imported from API",
                company=u["company"]["name"] if u.get("company") else "",
                website=u.get("website", "")
            )
            db.add(db_user)

        db.commit()

    except Exception as e:
        print("Seeding error:", e)

    finally:
        db.close()

# ================= STARTUP EVENT =================
@app.on_event("startup")
def startup_event():
    seed_data()

# ================= ROUTES =================

@app.get("/")
def home():
    return {"message": "Backend is running successfully 🚀"}

# 📌 GET ALL USERS
@app.get("/users")
def get_users(db: Session = Depends(get_db)):
    return crud.get_users(db)

# 📌 GET USER BY ID
@app.get("/users/{user_id}")
def get_user(user_id: int, db: Session = Depends(get_db)):
    user = crud.get_user(db, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

# 📌 CREATE USER
@app.post("/users")
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    return crud.create_user(db, user)

# 📌 UPDATE USER
@app.put("/users/{user_id}")
def update_user(user_id: int, user: schemas.UserUpdate, db: Session = Depends(get_db)):
    updated = crud.update_user(db, user_id, user)
    if not updated:
        raise HTTPException(status_code=404, detail="User not found")
    return updated

# 📌 DELETE USER
@app.delete("/users/{user_id}")
def delete_user(user_id: int, db: Session = Depends(get_db)):
    deleted = crud.delete_user(db, user_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="User not found")
    return {"message": "User deleted successfully"}