const dobInput = document.getElementById("dob");
const ageResults = document.getElementById("ageResults");

const fields = ["name", "weight", "length"];

function calculateAge(dob) {
  const birth = new Date(dob);
  const now = new Date();

  const days = Math.floor((now - birth) / (1000 * 60 * 60 * 24));
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30.44);

  document.getElementById("days").textContent = days;
  document.getElementById("weeks").textContent = weeks;
  document.getElementById("months").textContent = months;

  ageResults.style.display = "grid";
}

function scheduleMidnightRefresh() {
  const now = new Date();
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);

  setTimeout(() => {
    const dob = localStorage.getItem("baby_dob");
    if (dob) calculateAge(dob);
    scheduleMidnightRefresh();
  }, midnight - now);
}

// Load cached DOB
const savedDob = localStorage.getItem("baby_dob");
if (savedDob) {
  dobInput.value = savedDob;
  calculateAge(savedDob);
  scheduleMidnightRefresh();
}

dobInput.addEventListener("change", () => {
  localStorage.setItem("baby_dob", dobInput.value);
  calculateAge(dobInput.value);
  scheduleMidnightRefresh();
});

// Load & save baby info
fields.forEach((field) => {
  const input = document.getElementById(field);
  const saved = localStorage.getItem(`baby_${field}`);

  if (saved) input.value = saved;

  input.addEventListener("input", () => {
    localStorage.setItem(`baby_${field}`, input.value);
  });
});