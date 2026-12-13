const spotlightsContainer = document.querySelector("#spotlights-container");

async function loadSpotlights() {
  if (!spotlightsContainer) return;

  try {
    const response = await fetch("data/members.json");

    if (!response.ok) {
      throw new Error("Failed to load members");
    }

    const members = await response.json();

    const eligibleMembers = members.filter(
      (member) => member.membershipLevel == 2 || member.membershipLevel == 3,
    );

    eligibleMembers.sort(() => Math.random() - 0.5);

    const selectedMembers = eligibleMembers.slice(0, 3);

    spotlightsContainer.innerHTML = "";

    if (selectedMembers.length === 0) {
      spotlightsContainer.textContent = "No member spotlights available.";
      return;
    }

    selectedMembers.forEach((member) => {
      const card = document.createElement("article");
      card.className = "spotlight-card";

      card.innerHTML = `
        <div class="spotlight-heading">
          <h3>${member.companyName}</h3>
          <span class="membership-badge">
            ${member.membershipLevel == 3 ? "Gold Member" : "Silver Member"}
          </span>
        </div>

        <div class="spotlight-body">
          <img src="${member.image}" alt="${member.companyName} logo"
            width="100" height="100" loading="lazy">

          <div class="spotlight-details">
            <p>${member.tagline || "Chamber member"}</p>
            <p>${member.address || "Address not provided"}</p>
            <p>${member.phone || "Phone not provided"}</p>
            <a href="${member.website}" target="_blank"
              rel="noopener noreferrer">Visit website</a>
          </div>
        </div>
      `;

      spotlightsContainer.append(card);
    });
  } catch (error) {
    spotlightsContainer.textContent = "Unable to load business spotlights.";
    console.error(error);
  }
}

loadSpotlights();
