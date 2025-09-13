const options = document.querySelectorAll(".bundle-option");

// Reusable arrays for dropdown values
const sizes = ["S", "M", "L"];
const colors = ["Colour", "Black", "White"];

// Function to create one dropdown row with a number label
function createDropdownRow(index) {
  const row = document.createElement("div");
  row.classList.add("dropdown-row");

  // Label (#1, #2, ...)
  const label = document.createElement("span");
  label.textContent = `#${index}`;
  label.style.fontSize = "12px";
  label.style.color = "grey";

  const sizeSelect = document.createElement("select");
  sizes.forEach(size => sizeSelect.add(new Option(size)));

  const colorSelect = document.createElement("select");
  colors.forEach(color => colorSelect.add(new Option(color)));

  row.append(label, sizeSelect, colorSelect);
  return row;
}

// Add dropdown rows dynamically (2 per box)
options.forEach(option => {
  const dropdownContainer = option.querySelector(".dropdowns");
  const fragment = document.createDocumentFragment();

  for (let i = 1; i <= 2; i++) {
    fragment.appendChild(createDropdownRow(i));
  }

  dropdownContainer.appendChild(fragment);
});

// Handle expand/collapse + radio toggle
options.forEach(option => {
  option.addEventListener("click", () => {
    options.forEach(opt => {
      opt.classList.remove("active");
      opt.querySelector("input[type='radio']").checked = false;
    });

    option.classList.add("active");
    option.querySelector("input[type='radio']").checked = true;
  });
});
