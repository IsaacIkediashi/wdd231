const lastModified = document.querySelector("#lastModified");

const membershipDetails = document.querySelector(".membership-details");
const cardContainer = document.querySelector(".membership-cards");

function displayMembershipLevels(membership) {
 const level = membership.querySelector("h3").textContent;

 membershipDetails.innerHTML = `
 <h2>${level}</h2>
 <button id="close-modal">❌</button>

 <div>
 <h3>Benefits Include:</h3>

  ${level === "NP Membership" ? `
  <ul>
   <li>Access to selected chamber networking events.</li>
   <li>Business community newsletter.</li>
   <li>Access to basic business resources.</li>
   <li>Participation in non-profit community initiatives.</li>
   <li>Business networking opportunities.</li>
  </ul>
  <p>Cost: Free</p>
 `
 : level === "Bronze Membership" ? `
  <ul>
   <li>All NP membership benefits.</li>
   <li>Discounts on selected chamber events.</li>
   <li>Access to business development workshops.</li>
   <li>Business listing in the chamber directory.</li>
   <li>Invitations to member networking events.</li>
  </ul>
  <p>Cost: $30 annual</p>
 `
 : level === "Silver Membership"  ? `
  <ul>
   <li>All Bronze membership benefits.</li>
   <li>Priority registration for chamber events.</li>
   <li>Featured business spotlight opportunities.</li>
   <li>Discounts on training and professional seminars.</li>
   <li>Access to exclusive business networking sessions.</li>
   <li>Promotional opportunities through chamber channels.</li>
  </ul>
  <p>Cost: $60 annual<p>
 `
  : level === "Gold Membership" ? `
  <ul>
   <li>All Silver membership benefits.</li>
   <li>Premium business spotlight on the chamber homepage.</li>
   <li>Priority promotional opportunities.</li>
   <li>Complimentary access to selected premium events.</li>
   <li>Exclusive leadership and executive networking events.</li>
   <li>Special recognition in chamber publications.</li>
   <li>Opportunities to participate in business leadership forums.</li>
  </ul>
  <p>Cost: $130 annual</p>
 `
  : "<p>Unknown Membership</p>"}
     </div>
 `;

  membershipDetails.showModal();
  membershipDetails
    .querySelector("#close-modal")
    .addEventListener("click", () => {
  membershipDetails.close();
});
}

cardContainer.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  const membership = link.closest(".membership-card");

  if (!link) {
    return;
  }
  
  event.preventDefault();
  displayMembershipLevels(membership);
});

membershipDetails.addEventListener("click", (event) => {
  if (event.target === membershipDetails) {
    membershipDetails.close();
  }
});


lastModified.textContent = document.lastModified;