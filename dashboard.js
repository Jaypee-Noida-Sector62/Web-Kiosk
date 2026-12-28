// --- auth guard: bounce back to login if not authenticated ---
if (sessionStorage.getItem("cl_logged_in") !== "true") {
  window.location.href = "index.html";
}

const enroll = sessionStorage.getItem("cl_user") || "2405170087";
document.getElementById("enrollNo").textContent = enroll;

// --- accordion menu behaviour ---
document.querySelectorAll(".menu-item > .menu-label").forEach(label => {
  label.addEventListener("click", () => {
    const item = label.parentElement;
    const wasOpen = item.classList.contains("open");
    document.querySelectorAll(".menu-item").forEach(mi => mi.classList.remove("open"));
    if (!wasOpen) item.classList.add("open");
  });
});

// clicking a submenu entry marks it selected
document.querySelectorAll(".submenu li").forEach(li => {
  li.addEventListener("click", (e) => {
    e.stopPropagation();
    const submenu = li.parentElement;
    submenu.querySelectorAll("li").forEach(x => x.classList.remove("selected"));
    li.classList.add("selected");
  });
});

// --- result data (4th semester SGPA/CGPA updated to 8.3) ---
const results = [
  { sem: 1, gp: 81, courseCredits: 20, earnedCredits: 20, pointSGPA: 164, pointCGPA: 164, sgpa: 8.2, cgpa: 8.2 },
  { sem: 2, gp: 77, courseCredits: 20, earnedCredits: 20, pointSGPA: 171, pointCGPA: 171, sgpa: 8.6, cgpa: 8.4 },
  { sem: 3, gp: 77, courseCredits: 20, earnedCredits: 20, pointSGPA: 169, pointCGPA: 169, sgpa: 8.45, cgpa: 8.4 },
  { sem: 4, gp: 59, courseCredits: 20, earnedCredits: 20, pointSGPA: 151, pointCGPA: 151, sgpa: 8.3, cgpa: 8.38 },
  { sem: 5, gp: 61, courseCredits: 20, earnedCredits: 20, pointSGPA: 155, pointCGPA: 155, sgpa: 8.36, cgpa: 8.38 }
];

const tbody = document.getElementById("resultBody");
results.forEach(r => {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td class="sem-link">${r.sem}</td>
    <td>${r.gp}</td>
    <td>${r.courseCredits}</td>
    <td>${r.earnedCredits}</td>
    <td>${r.pointSGPA}</td>
    <td>${r.pointCGPA}</td>
    <td>${r.sgpa}</td>
    <td>${r.cgpa}</td>
  `;
  tbody.appendChild(tr);
});

document.querySelectorAll(".sem-link").forEach(cell => {
  cell.addEventListener("click", () => {
    alert("Subject list for Semester " + cell.textContent + " (demo only).");
  });
});

// logout on clicking user chip (simple demo)
document.querySelector(".user-chip").addEventListener("click", () => {
  if (confirm("Log out of CampusLynx?")) {
    sessionStorage.removeItem("cl_logged_in");
    window.location.href = "index.html";
  }
});
