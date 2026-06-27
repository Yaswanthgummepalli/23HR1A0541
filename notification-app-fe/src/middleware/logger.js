const API_URL = "http://4.224.186.213/evaluation-service/logs";

const token="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ5YXNodTIwMDVtZEBnbWFpbC5jb20iLCJleHAiOjE3ODI1Mzk5NDgsImlhdCI6MTc4MjUzOTA0OCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjhjOTJiNGFiLWQ2NTEtNDYwNC05MGRlLTZjZTMwYTg5OTU2YyIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6Inlhc3dhbnRoIiwic3ViIjoiYWU2MDY5ZDAtNzIzYi00YTJmLTg4MDgtNGNkMjI4YmY1ZDA1In0sImVtYWlsIjoieWFzaHUyMDA1bWRAZ21haWwuY29tIiwibmFtZSI6Inlhc3dhbnRoIiwicm9sbE5vIjoiMjNocjFhMDU0MSIsImFjY2Vzc0NvZGUiOiJhVGt5YnMiLCJjbGllbnRJRCI6ImFlNjA2OWQwLTcyM2ItNGEyZi04ODA4LTRjZDIyOGJmNWQwNSIsImNsaWVudFNlY3JldCI6InhEelRzcUJ1VlF0WFV2dEcifQ.2xqrsCVMoLpXLyfa9osZoDAnRXXf1iq3CTccUcSZ8dk";

async function Log(stack, level, packageName, message) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        stack,
        level,
        package: packageName,
        message
      })
    });

    if (!response.ok) {
      console.error(`Logging failed: ${response.status}`);
      return;
    }

    const data = await response.json();
    console.log("Log sent successfully:", data);
  } catch (error) {
    console.error("Error while sending log:", error.message);
  }
}

module.exports = { Log };