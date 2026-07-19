async function loadGovernmentData(){

    const response = await fetch("http://127.0.0.1:8000/emergency");
    const reports = await response.json();

    document.getElementById("activeReports").textContent = reports.length;

}

loadGovernmentData();