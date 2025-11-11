import { fetchVehicles } from "./api.js";

const vehicleContainer = document.getElementById("vehicleContainer");
const typeFilter = document.getElementById("typeFilter");
const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");
const availableFilter = document.getElementById("availableFilter");
const sortBy = document.getElementById("sortBy");
const resultsCount = document.getElementById("resultsCount");
const resetFilters = document.getElementById("resetFilters");

let allVehicles = [];

function renderVehicles(vehicles) {
  vehicleContainer.innerHTML = "";
  if (vehicles.length === 0) {
    vehicleContainer.innerHTML =
      "<p>No vehicles match the selected filters.</p>";
    resultsCount.textContent = "No vehicles found.";
    return;
  }
  resultsCount.textContent = `${vehicles.length} vehicle${
    vehicles.length > 1 ? "s" : ""
  } found`;
  
  vehicles.forEach((vehicle) => {
    const card = document.createElement("div");
    card.className = "vehicle-card";
    card.innerHTML = `
      <div class="vehicle-image">
        <img src="${vehicle.imageUrl}" alt="${vehicle.name}" />
        <span class="vehicle-badge ${vehicle.category?.toLowerCase() || ""}">${
      vehicle.category || ""
    }</span>
        <span class="vehicle-status ${
          vehicle.available ? "available" : "unavailable"
        }">
          ${vehicle.available ? "Available" : "Not Available"}
        </span>
      </div>
      <div class="vehicle-details">
        <div class="vehicle-header">
          <span class="vehicle-title">${vehicle.name}</span>
          <span class="vehicle-price">₹${vehicle.pricePerDay.toLocaleString(
            "en-IN"
          )}<span class="period">/day</span></span>
        </div>
        <div class="vehicle-specs">
          <span class="spec-item"><i class="fas fa-car-side"></i> ${
            vehicle.type
          }</span>
          <span class="spec-item"><i class="fas fa-tags"></i> ${
            vehicle.category
          }</span>
        </div>
        <div class="vehicle-footer">
          <button class="btn-book"${vehicle.available ? "" : " disabled"}>${
      vehicle.available ? "Book Now" : "Unavailable"
    }</button>
        </div>
      </div>
    `;
    vehicleContainer.appendChild(card);
  });
}

function applyFilters() {
  const type = typeFilter.value;
  const category = categoryFilter.value;
  const price = priceFilter.value;
  const onlyAvailable = availableFilter.checked;

  let filtered = allVehicles.filter((v) => {
    const matchesType = !type || v.type === type;
    const matchesCategory = !category || v.category === category;
    const matchesAvailable = !onlyAvailable || v.available === true;
    let matchesPrice = true;
    if (price) {
      const [min, max] = price.split("-");
      if (max) {
        matchesPrice =
          v.pricePerDay >= parseInt(min) && v.pricePerDay <= parseInt(max);
      } else if (price.endsWith("+")) {
        matchesPrice = v.pricePerDay >= parseInt(price);
      }
    }
    return matchesType && matchesCategory && matchesAvailable && matchesPrice;
  });

  // Sorting
  switch (sortBy.value) {
    case "price-low":
      filtered = filtered.slice().sort((a, b) => a.pricePerDay - b.pricePerDay);
      break;
    case "price-high":
      filtered = filtered.slice().sort((a, b) => b.pricePerDay - a.pricePerDay);
      break;
    case "name-asc":
      filtered = filtered.slice().sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "name-desc":
      filtered = filtered.slice().sort((a, b) => b.name.localeCompare(a.name));
      break;
    default:
      // Featured or default order
      break;
  }

  renderVehicles(filtered);
}

function resetAllFilters() {
  typeFilter.value = "";
  categoryFilter.value = "";
  priceFilter.value = "";
  availableFilter.checked = true;
  sortBy.value = "featured";
  applyFilters();
}

async function init() {
  resultsCount.textContent = "Loading vehicles...";
  allVehicles = await fetchVehicles();
  applyFilters();
}

typeFilter.addEventListener("change", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
priceFilter.addEventListener("change", applyFilters);
availableFilter.addEventListener("change", applyFilters);
sortBy.addEventListener("change", applyFilters);
resetFilters.addEventListener("click", resetAllFilters);

init();
