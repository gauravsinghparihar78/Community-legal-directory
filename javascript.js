let data = [
  {
    name: "National Legal Services Authority (NALSA)",
    category: "General Legal Aid",
    eligibility: "Women, children, and low-income citizens",
    location: "District Court Legal Aid Clinic",
    contact: "Helpline: 15100",
    verified: true
  },
  {
    name: "National Consumer Helpline",
    category: "Consumer Rights",
    eligibility: "All consumers with product/service complaints",
    location: "State Consumer Commission Office",
    contact: "Toll-Free: 1915",
    verified: true
  },
  {
    name: "Sakhi One Stop Centre",
    category: "Women Support",
    eligibility: "Any woman needing legal or emergency support",
    location: "Civil Hospital Campus",
    contact: "Helpline: 181",
    verified: true
  },
  {
    name: "District Labor Facilitation Cell",
    category: "Labor & Wages",
    eligibility: "Unorganized sector workers and wage-dispute complainants",
    location: "Labor Bhawan, Industrial Area",
    contact: "Toll-Free: 1800-180-2129",
    verified: true
  }
];

function showData() {
  let text = document.getElementById("search").value.toLowerCase();
  let cat = document.getElementById("category").value;
  let list = document.getElementById("list");
  list.innerHTML = "";

  for (let i = 0; i < data.length; i++) {
    let item = data[i];
    let matchText = item.name.toLowerCase().includes(text) || item.location.toLowerCase().includes(text);
    let matchCat = (cat === "All" || item.category === cat);

    if (matchText && matchCat) {
      let status = item.verified
        ? `<span class="badge verified">✓ Verified</span>`
        : `<span class="badge pending">⏳ Pending Verification</span>`;

      list.innerHTML += `
        <div class="card">
          ${status}
          <h4>${item.name}</h4>
          <span class="cat-tag">${item.category}</span>
          <p><b>Eligibility:</b> ${item.eligibility}</p>
          <p><b>Location:</b> ${item.location}</p>
          <p><b>Contact:</b> ${item.contact}</p>
          <button class="btn-edit" onclick="editItem(${i})">Update Info</button>
          ${!item.verified ? `<button class="btn-verify" onclick="verifyItem(${i})">Verify</button>` : ""}
        </div>
      `;
    }
  }
}

function saveResource() {
  let idx = document.getElementById("editIndex").value;
  let newItem = {
    name: document.getElementById("name").value,
    category: document.getElementById("catInput").value,
    eligibility: document.getElementById("eligibility").value,
    location: document.getElementById("location").value,
    contact: document.getElementById("contact").value,
    verified: false
  };

  if (!newItem.name || !newItem.location || !newItem.contact) {
    alert("Please fill all fields");
    return;
  }

  if (idx == -1) {
    data.push(newItem);
  } else {
    data[idx] = newItem;
    document.getElementById("editIndex").value = -1;
  }

  document.getElementById("name").value = "";
  document.getElementById("eligibility").value = "";
  document.getElementById("location").value = "";
  document.getElementById("contact").value = "";
  showData();
}

function editItem(i) {
  document.getElementById("editIndex").value = i;
  document.getElementById("name").value = data[i].name;
  document.getElementById("catInput").value = data[i].category;
  document.getElementById("eligibility").value = data[i].eligibility;
  document.getElementById("location").value = data[i].location;
  document.getElementById("contact").value = data[i].contact;
  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
}

function verifyItem(i) {
  data[i].verified = true;
  showData();
}

showData();