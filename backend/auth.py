from datetime import datetime, timedelta
from jose import jwt

SECRET = "secretkey"

def create_token(data: dict):
    payload = data.copy()
    payload["exp"] = datetime.utcnow() + timedelta(days=1)
    return jwt.encode(payload, SECRET, algorithm="HS256")