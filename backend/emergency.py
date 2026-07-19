from fastapi import APIRouter, HTTPException
from geopy.geocoders import Nominatim


router = APIRouter()


# Store reports
reports = []


# Location finder
geolocator = Nominatim(user_agent="aegis_ai")



# ================= CREATE EMERGENCY =================

@router.post("/emergency")
def create_emergency(
    incident_type: str,
    location: str,
    severity: str,
    description: str
):

    latitude = None
    longitude = None


    try:

        place = geolocator.geocode(location)

        if place:

            latitude = place.latitude
            longitude = place.longitude


    except:

        pass



    report = {

        "id": len(reports) + 1,

        "incident_type": incident_type,

        "location": location,

        "severity": severity,

        "description": description,

        "status": "Active",

        "latitude": latitude,

        "longitude": longitude

    }



    reports.append(report)



    return {

        "message": "Emergency reported successfully",

        "report": report

    }





# ================= GET EMERGENCIES =================

@router.get("/emergency")
def get_emergencies():

    return reports





# ================= UPDATE STATUS =================

@router.put("/emergency/{id}")
def update_emergency_status(
    id:int,
    status:str
):


    for report in reports:


        if report["id"] == id:


            report["status"] = status


            return {

                "message":"Status updated successfully",

                "report":report

            }



    raise HTTPException(

        status_code=404,

        detail="Report not found"

    )