let carlist = [];

function add() {
  let company = document.getElementById("company-name").value;
  let vehicle = document.getElementById("vehicle-name").value;
  let color = document.getElementById("color").value;
  let CC = document.getElementById("CC").value;
  let year = document.getElementById("year").value;

  let car = {
    company: company,
    vehicle: vehicle,
    color: color,
    CC: CC,
    year: year,
  };

  carlist.push(car);

  document.getElementById("display-area").innerHTML =
    "<p>Car added successfully!</p>";

  document.getElementById("company-name").value = "";
  document.getElementById("vehicle-name").value = "";
  document.getElementById("color").value = "";
  document.getElementById("CC").value = "";
  document.getElementById("year").value = "";
}

function showallcars() {
  let display = document.getElementById("display-area");
  display.innerHTML = "";

  if (carlist.length === 0) {
    display.innerHTML = "<p>No cars added yet.</p>";
    return;
  }

  let table = document.createElement("table");
  table.innerHTML = `
    <tr>
      <th>Company Name</th>
      <th>Vehicle Name</th>
      <th>Color</th>
      <th>CC</th>
      <th>Year</th>
    </tr>
  `;

  for (let i = 0; i < carlist.length; i++) {
    let car = carlist[i];
    let row = document.createElement("tr");
    row.innerHTML = `
      <td>${car.company}</td>
      <td>${car.vehicle}</td>
      <td>${car.color}</td>
      <td>${car.CC}</td>
      <td>${car.year}</td>
    `;
    table.appendChild(row);
  }

  display.appendChild(table);
}

function clearall() {
  document.getElementById("company-name").value = "";
  document.getElementById("vehicle-name").value = "";
  document.getElementById("color").value = "";
  document.getElementById("CC").value = "";
  document.getElementById("year").value = "";

  document.getElementById("display-area").innerHTML = "";
}


// function cleartable() {
//   document.getElementById("display-area").innerHTML = "";
// }



