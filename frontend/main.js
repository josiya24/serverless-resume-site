const apiUrl = "https://resume-visitor-counter.josiyajolly.workers.dev";

async function updateVisitorCount() {
  try {
    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error("Network response was not ok");
    const data = await response.json();
    document.getElementById("visitor-count").textContent = data.count;
  } catch (error) {
    console.error("Error fetching visitor count:", error);
    document.getElementById("visitor-count").textContent = "Unavailable";
  }
}

updateVisitorCount();