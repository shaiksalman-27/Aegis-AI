from fastapi import APIRouter


router = APIRouter()


@router.get("/weather/{city}")
def get_weather(city:str):

    # temporary weather data
    # later we connect real weather API

    return {

        "city": city,

        "temperature": "32°C",

        "humidity": "70%",

        "rain": "40%",

        "wind": "18 km/h",

        "alert":
        "Normal weather conditions"

    }