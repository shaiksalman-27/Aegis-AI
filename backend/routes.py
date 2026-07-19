from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import SessionLocal
from models import User
from auth import hash_password, verify_password


router = APIRouter()


# ================= DATABASE CONNECTION =================

def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()



# ================= SIGNUP API =================

@router.post("/signup")
def signup(
    name: str,
    email: str,
    password: str,
    phone: str = None,
    db: Session = Depends(get_db)
):

    existing_user = db.query(User).filter(
        User.email == email
    ).first()


    if existing_user:

        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )


    new_user = User(

        name=name,
        email=email,
        password=hash_password(password),
        phone=phone

    )


    db.add(new_user)

    db.commit()

    db.refresh(new_user)


    return {

        "message": "User registered successfully",

        "user_id": new_user.id

    }



# ================= LOGIN API =================

@router.post("/login")
def login(

    email: str,

    password: str,

    db: Session = Depends(get_db)

):

    user = db.query(User).filter(

        User.email == email

    ).first()



    if not user:

        raise HTTPException(

            status_code=404,

            detail="User not found"

        )



    if not verify_password(password, user.password):

        raise HTTPException(

            status_code=401,

            detail="Incorrect password"

        )



    return {

        "message": "Login successful",

        "user_id": user.id,

        "name": user.name,

        "email": user.email,

        "phone": user.phone,

        "role": user.role

    }



# ================= PROFILE API =================

@router.get("/profile/{email}")
def get_profile(

    email: str,

    db: Session = Depends(get_db)

):


    user = db.query(User).filter(

        User.email == email

    ).first()



    if not user:


        raise HTTPException(

            status_code=404,

            detail="User not found"

        )



    return {


        "name": user.name,

        "email": user.email,

        "phone": user.phone,

        "role": user.role

    }

# ================= ALL USERS API =================

@router.get("/users")
def get_users(
    db: Session = Depends(get_db)
):

    users = db.query(User).all()


    return [

        {
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "phone": user.phone,
            "role": user.role
        }

        for user in users

    ]