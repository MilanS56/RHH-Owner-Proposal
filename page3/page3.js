const calculatorData = {
  ltr: {
    label: "Long-term Rental (Classic · 90%)",
    income: "AED 90,000"
  },
  occupancy: ["75%", "80%", "85%", "90%", "95%", "100%"],
  sections: [
    {
      title: "INCOME",
      rows: [
        { label: "Gross Annual Revenue (AED)", values: [139632,148941,158249,167558,176867,186176] }
      ]
    },
    {
      title: "COSTS",
      rows: [
        { label: "Internet / Phone", values: [4320,4320,4320,4320,4320,4320] },
        { label: "Utility Bills", values: [6500,6500,6500,6500,6500,6500] },
        { label: "Maintenance", values: [1750,1750,1750,1750,1750,1750] }
      ]
    },
    {
      title: "FEES",
      rows: [
        { label: "Management Fees (17%)", values: [23737,25320,26902,28485,30067,31650] }
      ]
    },
    {
      title: "NET OUTCOME",
      class: "net",
      rows: [
        { label: "Net Annual Income (AED)", values: [103324,111051,118777,126503,134230,141956] }
      ]
    },
    {
      title: "Increase vs Long-term Rental",
      class: "increase",
      rows: [
        { label: "Increase vs Long-term Rental", values: ["15%","23%","32%","41%","49%","58%"] }
      ]
    }
  ]
};

function renderCalculator(data){
  const mount = document.getElementById("calculatorMount");

  mount.innerHTML = `
    <div class="engine">
      <div class="header">
        <div class="ltr">
          <div class="label">${data.ltr.label}</div>
          <div class="value">${data.ltr.income}</div>
          <div class="label">Net Annual Income</div>
        </div>
      </div>

      <table id="table">
        <thead>
          <tr>
            <th>Occupancy</th>
            ${data.occupancy.map((o,i)=>`<th onclick="selectCol(${i+1})">${o}${o==="85%"?"<br><small>Recommended</small>":""}</th>`).join("")}
          </tr>
        </thead>
        <tbody>
          ${data.sections.map(section => `
            <tr class="group"><td colspan="7">${section.title}</td></tr>
            ${section.rows.map(row => `
              <tr class="${section.class||""}">
                <td>${row.label}</td>
                ${row.values.map(v=>`<td>${v.toLocaleString ? v.toLocaleString() : v}</td>`).join("")}
              </tr>
            `).join("")}
          `).join("")}
        </tbody>
      </table>
    </div>
  `;

  selectCol(3);
}

function selectCol(index){
  document.querySelectorAll("#table tr").forEach(row=>{
    row.querySelectorAll("th,td").forEach((cell,i)=>{
      cell.classList.toggle("active", i===index);
    });
  });
}

renderCalculator(calculatorData);

// Later replace with API
// fetch("/api/calculator").then(res=>res.json()).then(data=>renderCalculator(data));
