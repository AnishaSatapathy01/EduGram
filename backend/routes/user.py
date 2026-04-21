import os
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import func
from sqlalchemy.orm import Session
from passlib.context import CryptContext

from database import SessionLocal
from models import User
from auth import create_token
from pydantic import BaseModel, EmailStr


TEACHER_CODE = os.environ.get("TEACHER_CODE", "SECRET123")
pwd_context = CryptContext(schemes=["argon2"], deprecated="auto")

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    role: str
    code: str | None = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/register")
def register(user: UserCreate, db: Session = Depends(get_db)):
    email = user.email.strip().lower()

    # Check duplicate
    if db.query(User).filter(func.lower(User.email) == email).first():
        raise HTTPException(status_code=409, detail="Email already registered")

    # Validate teacher code
    assigned_role = "student"
    if user.role.strip().lower() == "teacher":
        if not user.code or user.code.strip() != TEACHER_CODE:
            raise HTTPException(status_code=403, detail="Invalid teacher code")
        assigned_role = "teacher"

    new_user = User(
        email=email,
        password=pwd_context.hash(user.password),
        role=assigned_role
    )
    db.add(new_user)
    db.commit()
    return {"msg": "User created", "role": assigned_role}

@router.post("/login")
def login(user: UserLogin, db: Session = Depends(get_db)):
    email = user.email.strip().lower()
    db_user = db.query(User).filter(func.lower(User.email) == email).first()

    if not db_user or not pwd_context.verify(user.password, db_user.password):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_token({"user_id": db_user.id})
    return {"token": token, "role": db_user.role}