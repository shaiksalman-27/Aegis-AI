from fastapi import APIRouter


router = APIRouter()


ADMIN_EMAIL = "admin@aegisai.com"
ADMIN_PASSWORD = "admin123"



# ================= ADMIN LOGIN =================

@router.post("/admin/login")
def admin_login(
    email: str,
    password: str
):

    if email == ADMIN_EMAIL and password == ADMIN_PASSWORD:

        return {

            "message": "Admin login successful",

            "role": "admin"

        }


    return {

        "message": "Invalid admin credentials"

    }



# ================= ADMIN STATS =================

@router.get("/admin/stats")
def admin_stats():

    from emergency import reports


    return {

        "total_emergencies": len(reports),


        "active_cases": len(
            [
                r for r in reports
                if r["status"] == "Active"
            ]
        ),


        "high_risk": len(
            [
                r for r in reports
                if r["severity"].lower()
                in ["high", "critical"]
            ]
        )

    }