from fastapi import FastAPI
from database import Base, engine
from routes import user
from dotenv import load_dotenv

load_dotenv()  # ← must be FIRST, before any other imports

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.include_router(user.router)