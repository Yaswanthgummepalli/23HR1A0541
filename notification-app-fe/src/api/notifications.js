
import { Log } from "../middleware/logger";

const API_URL = "http://4.224.186.213/evaluation-service/notifications";

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ5YXNodTIwMDVtZEBnbWFpbC5jb20iLCJleHAiOjE3ODI1Mzk5NDgsImlhdCI6MTc4MjUzOTA0OCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjhjOTJiNGFiLWQ2NTEtNDYwNC05MGRlLTZjZTMwYTg5OTU2YyIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6Inlhc3dhbnRoIiwic3ViIjoiYWU2MDY5ZDAtNzIzYi00YTJmLTg4MDgtNGNkMjI4YmY1ZDA1In0sImVtYWlsIjoieWFzaHUyMDA1bWRAZ21haWwuY29tIiwibmFtZSI6Inlhc3dhbnRoIiwicm9sbE5vIjoiMjNocjFhMDU0MSIsImFjY2Vzc0NvZGUiOiJhVGt5YnMiLCJjbGllbnRJRCI6ImFlNjA2OWQwLTcyM2ItNGEyZi04ODA4LTRjZDIyOGJmNWQwNSIsImNsaWVudFNlY3JldCI6InhEelRzcUJ1VlF0WFV2dEcifQ.2xqrsCVMoLpXLyfa9osZoDAnRXXf1iq3CTccUcSZ8dk";

export async function fetchNotifications(page=1,limit=10,type="") {
  try {
    await Log(
      "frontend",
      "info",
      "api",
      "Fetching notifications from server"
    );
    const url = new URL(API_URL);

        url.searchParams.append("page", page);
        url.searchParams.append("limit", limit);

        if (type) {
        url.searchParams.append("notification_type", type);
        }

    const response = await fetch(url, {
        method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      await Log(
        "frontend",
        "error",
        "api",
        `Request failed with status ${response.status}`
      );

      throw new Error("Failed to fetch notifications");
    }

    const data = await response.json();

    await Log(
      "frontend",
      "info",
      "api",
      "Notifications fetched successfully"
    );

    return data;
  } catch (error) {
    await Log(
      "frontend",
      "error",
      "api",
      error.message
    );

    throw error;
  }
}