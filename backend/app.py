from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import engine, Base

import models

from routes import router as user_router
from emergency import router as emergency_router
from chatbot import router as chatbot_router
from admin import router as admin_router
from weather import router as weather_router


# ================= DATABASE =================

Base.metadata.create_all(bind=engine)



# ================= APP CONFIG =================

app = FastAPI(

    title="Aegis AI API",

    description="AI Powered Crisis Management and Emergency Response Platform",

    version="1.0"

)



# ================= CORS =================

app.add_middleware(

    CORSMiddleware,

    allow_origins=["*"],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],

)



# ================= ROUTERS =================


# User Authentication
app.include_router(
    user_router,
    tags=["Users"]
)



# Emergency Management
app.include_router(
    emergency_router,
    tags=["Emergency"]
)



# AI Chatbot
app.include_router(
    chatbot_router,
    tags=["AI Assistant"]
)



# Admin Dashboard
app.include_router(
    admin_router,
    tags=["Admin"]
)

app.include_router(
    weather_router,
    tags=["Weather"]
)

# ================= HOME API =================


@app.get(
    "/",
    tags=["System"]
)
def home():

    return {

        "message":
        "Welcome to Aegis AI Backend",

        "status":
        "Running Successfully",

        "modules":[

            "User Authentication",

            "Emergency Reporting",

            "Live Crisis Map",

            "AI Assistant",

            "Admin Dashboard"

        ]

    }