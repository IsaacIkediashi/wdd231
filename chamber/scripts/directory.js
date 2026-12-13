const membersContainer = document.querySelector("#members");
const gridButton = document.querySelector("#grid-view");
const listButton = document.querySelector("#list-view");


gridButton.addEventListener("click", () => {
  listButton.classList.remove("active");
  gridButton.classList.add("active");
});

listButton.addEventListener("click", () => {
 gridButton.classList.remove("active");
 listButton.classList.add("active");
});

const currentYear = document.querySelector("#current-year");
const lastModified = document.querySelector("#lastModified");
const now = new Date();

if (currentYear) currentYear.textContent = now.getFullYear();
if (lastModified) lastModified.textContent = document.lastModified;

function getMembership(level) {
  const normalizedLevel = Number(level);
  if (normalizedLevel === 3) return "Gold Member";
  if (normalizedLevel === 2) return "Silver Member";
  return "Member";
}

function createBusinessCard(member) {
  
  return card;
}

async function getMembers() {
  if (!membersContainer) return;

  try {
    const response = await fetch("data/members.json");
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

    const members = await response.json();

  } catch (error) {
    membersContainer.innerHTML = "<p>Unable to load the business directory. Please try again later.</p>";
    console.error("Directory error:", error);
  }
}

getMembers();
