function createTable() {
    //Write your code here
  function createTable() {
  // 1. Get input from user
  const rn = prompt("Input number of rows");
  const cn = prompt("Input number of columns");

  // 2. Convert inputs to numbers
  const rows = parseInt(rn);
  const cols = parseInt(cn);

  // 3. Validation: Check if inputs are non-numeric, 0, or negative
  if (isNaN(rows) || isNaN(cols)) {
    return; // Ignore non-numeric values as per requirements
  }

  if (rows <= 0 || cols <= 0) {
    alert("Please enter a positive number for rows and columns.");
    return;
  }

  // 4. Get the table element and clear any existing content
  const table = document.getElementById("myTable");
  table.innerHTML = "";

  // 5. Build the table
  for (let i = 0; i < rows; i++) {
    // Create a table row (tr)
    const tr = document.createElement("tr");

    for (let j = 0; j < cols; j++) {
      // Create a table data cell (td)
      const td = document.createElement("td");
      
      // Set the text content: Row-i Column-j
      td.textContent = `Row-${i} Column-${j}`;
      
      // Append cell to row
      tr.appendChild(td);
    }

    // Append row to table
    table.appendChild(tr);
  }
}
}
