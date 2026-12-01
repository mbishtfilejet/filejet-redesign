// Google Chart Script Start
google.charts.load("current", { packages: ["corechart"] });
let lastClickedChart = null;

google.charts.setOnLoadCallback(() => {
  drawDonutChart(
    "donut_chart",
    [
      ["Task", "Count"],
      ["Overdue", 50],
      ["Urgent", 10],
      ["Upcoming", 30],
      ["Unacknowledged", 10],
    ],
    ["#E73B18", "#FFB60C", "#00B2EB", "#00BA70"],
    "78%",
    "78%"
  );

  drawDonutChart(
    "donut_chart_2",
    [
      ["Task", "Count"],
      ["In Good Standing", 15],
      ["Not Good Standing", 8],
      ["Inactive", 3],
      ["Unknown", 5],
    ],
    ["#00BA70", "#E73B18", "#8690A0", "#1a4d9e"],
    "78%",
    "78%"
  );

  drawDonutChart(
    "donut_chart_3",
    [
      ["Task", "Count"],
      ["In Process", 5],
      ["Sent", 5],
      ["Completed", 5],
    ],
    ["#4744D1", "#00B2EB", "#00BA70"],
    "78%",
    "78%"
  );

  attachClickEvents();
});

// ✅ Fixed: Function to draw a donut chart
function drawDonutChart(containerId, chartData, colors, width, height) {
  let container = document.getElementById(containerId);
  if (!container) {
    console.error(`Error: Element with ID '${containerId}' not found.`);
    return;
  }

  var data = google.visualization.arrayToDataTable(chartData);

  var chartAreaSize =
    width === "140%"
      ? { width: "100%", height: "100%", top: 10, bottom: 10 }
      : { width: width, height: height };

  var options = {
    pieHole: 0.55,
    colors: colors,
    legend: "none",
    pieSliceText: "none",
    backgroundColor: "transparent",
    chartArea: chartAreaSize,
    pieSliceBorderColor: "#FFFFFF",
    tooltip: { trigger: "none" }, // Disable tooltip
  };

  var chart = new google.visualization.PieChart(container);

  // ✅ Fixed: Prevent errors when no selection
  google.visualization.events.addListener(chart, "select", function () {
    var selection = chart.getSelection();
    if (selection.length > 0) {
      var sliceLabel = chartData[selection[0].row + 1][0];
      highlightStatus(sliceLabel);
    }
  });

  chart.draw(data, options);
}

// ✅ Fixed: Attach click events safely
function attachClickEvents() {
  document.querySelectorAll(".nav-item").forEach((li) => {
    let piechart = li.querySelector(".piechart");
    if (!piechart) return; // Prevents errors

    li.addEventListener("click", function () {
      if (lastClickedChart) {
        redrawChart(lastClickedChart, "78%", "78%"); // Reset previous chart size
      }

      redrawChart(piechart.id, "140%", "140%"); // Increase clicked chart size
      lastClickedChart = piechart.id;
    });
  });
}

// ✅ Fixed: Function to redraw the chart with increased size
function redrawChart(chartId, width, height) {
  let chartData, colors;

  if (chartId === "donut_chart") {
    chartData = [
      ["Task", "Count"],
      ["Overdue", 50],
      ["Urgent", 10],
      ["Upcoming", 30],
      ["Unacknowledged", 10],
    ];
    colors = ["#E73B18", "#FFB60C", "#00B2EB", "#00BA70"];
  } else if (chartId === "donut_chart_2") {
    chartData = [
      ["Task", "Count"],
      ["In Good Standing", 15],
      ["Not Good Standing", 8],
      ["Inactive", 3],
      ["Unknown", 5],
    ];
    colors = ["#00BA70", "#E73B18", "#8690A0", "#1a4d9e"];
  } else if (chartId === "donut_chart_3") {
    chartData = [
      ["Task", "Count"],
      ["In Process", 5],
      ["Sent", 5],
      ["Completed", 5],
    ];
    colors = ["#4744D1", "#00B2EB", "#00BA70"];
  }

  drawDonutChart(chartId, chartData, colors, width, height);
}

// ✅ Fixed: Function to highlight status when a pie slice is clicked
function highlightStatus(status) {
  document.querySelectorAll(".list-group-item").forEach((item) => {
    item.classList.remove("active-status");
  });

  document.querySelectorAll(".list-group-item").forEach((item) => {
    if (item.textContent.toLowerCase().includes(status.toLowerCase())) {
      item.classList.add("active-status"); // Add highlight class
    }
  });
}


// Google Chart Script End 


// filter start

document.addEventListener("DOMContentLoaded", function () {
  function setupMultiSelect(containerId, dropdownId, searchInputId, checkboxClass, selectAllId, defaultSelected = [], maxSelection = 2) {
    const dropdown = document.getElementById(dropdownId);
    const multiSelectContainer = document.getElementById(containerId);
    const selectAllCheckbox = document.getElementById(selectAllId);

    // ✅ Skip setup if container or dropdown not present
    if (!dropdown || !multiSelectContainer) return;

    const checkboxes = dropdown.querySelectorAll(`.${checkboxClass}`);

    function getMaxSelection() {
      // added-code-start this need to be added to actual code of setupMultiSelect
      if (window.innerWidth <= 1600 && ["sopStatusContainer", "sopCheckContainer", "SOPjurisdictionContainer", "RAjurisdictionContainer"].includes(containerId)) return 1;
      // added-code-end

      const filterValueContainer = dropdown.closest('.report-filter-value');
      const dropdownFilterContainer = dropdown.closest('.dropdown.filter-option');

      if (filterValueContainer) {
        const children = [...filterValueContainer.children];
        const dropdownIndex = children.indexOf(dropdownFilterContainer);
        const width = window.innerWidth;

        const isLastOdd =
          dropdownIndex === children.length - 1 &&
          dropdownIndex % 2 === 0;

        if (isLastOdd) {
          if (width <= 798) return 2;
          if (width <= 990) return 4;
          if (width <= 1200) return 2;
          if (width <= 1400) return 3;
          return 4;
        }

        if (width <= 798) return 1;
        if (width <= 990) return 2;
        if (width <= 1550) return 1;
        if (width <= 1700) return 2;

        return 2;
      }

      if (window.innerWidth < 1300) {
        if ([
          "addjurisdictionContainer", "roleContainer1", "roleContainer2", "roleContainer4",
          "memberroleContainer", "annualroleContainer", "reqselectEntityContainer2",
          "reqselectEntityContainer3", "selectEntityContainer", "exaddjurisdictionContainer"
        ].includes(containerId)) {
          return 3;
        }
        return 1;
      }
      return maxSelection;
    }

    // Insert search box
    const searchInput = document.createElement("input");
    searchInput.type = "text";
    searchInput.classList.add("dropdown-search-input");
    searchInput.placeholder = "Search...";
    searchInput.autocomplete = "off";

    // add search field only when search is allowed
    if (!dropdown.classList.contains('search-disabled')) {
      dropdown.prepend(searchInput);
    }

    // Set default checkboxes
    checkboxes.forEach(cb => {
      if (defaultSelected.includes(cb.getAttribute("data-value"))) {
        cb.checked = true;
      }
    });

    updateSelectedOptions(false);

    // Search filter
    searchInput.addEventListener("input", function () {
      const filter = searchInput.value.toLowerCase();
      const items = dropdown.querySelectorAll(".dropdown-item");
      items.forEach(item => {
        const text = item.innerText.toLowerCase();
        item.style.display = text.includes(filter) ? "" : "none";
      });
    });

    dropdown.addEventListener("change", function (event) {
      if (event.target.classList.contains(checkboxClass)) {
        updateSelectedOptions(true);
      }
    });

    if (selectAllCheckbox) {
      selectAllCheckbox.addEventListener("change", function () {
        checkboxes.forEach(cb => {
          cb.checked = selectAllCheckbox.checked;
        });
        updateSelectedOptions(true);
      });
    }

    function updateSelectedOptions(shouldFocus = true) {
      const selectedCheckboxes = dropdown.querySelectorAll(`.${checkboxClass}:checked`);
      const selectedValues = Array.from(selectedCheckboxes).map(cb => cb.getAttribute("data-value"));

      // Clear container
      multiSelectContainer.innerHTML = "";

      // Add selected options
      selectedValues.slice(0, getMaxSelection()).forEach(value => {
        const span = document.createElement("span");
        span.classList.add("selected-option");
        span.innerHTML = `
          <span class="selected-option-text">${value}</span>
          <span class="remove-option">
            <img src="/dist/images/icons/filter-close.svg" alt="Remove" class="remove-icon-img">
          </span>
        `;
        span.querySelector(".remove-option").addEventListener("click", function () {
          const checkbox = [...dropdown.querySelectorAll(`.${checkboxClass}`)].find(cb => cb.getAttribute("data-value") === value);
          if (checkbox) {
            if (checkbox.getAttribute("data-value") === "All") {
              checkboxes.forEach(cb => {
                cb.checked = false;
              });
            }
            checkbox.checked = false;
          };
          updateSelectedOptions(true);
        });
        multiSelectContainer.appendChild(span);
      });

      if (selectedValues.length > getMaxSelection()) {
        const summarySpan = document.createElement("span");
        summarySpan.classList.add("selected-option");
        summarySpan.innerHTML = `+${selectedValues.length - getMaxSelection()}`;
        multiSelectContainer.appendChild(summarySpan);
      }

      const input = document.createElement("input");
      input.type = "button";
      input.classList.add("search-input");
      input.id = searchInputId;
      input.value = selectedValues.length === 0 ? getPlaceholder(containerId) : "";
      input.autocomplete = "off";
      multiSelectContainer.appendChild(input);

      if (shouldFocus) input.focus();
    }

    function getPlaceholder(containerId) {
      switch (containerId) {
        case "jurisdictionContainer":
        case "entityJurisdictionContainer":
        case "orderJurisdictionContainer":
        case "RAjurisdictionContainer":
        case "SOPjurisdictionContainer":
          return "Jurisdictions";
        case "taskContainer": return "Tasks";
        case "tagContainer": return "Filter By Tag";
        case "orderTaskContainer": return "Service";
        case "addjurisdictionContainer":
        case "exaddjurisdictionContainer": return "Select States";
        case "entityStatusContainer": return "Entity Status";
        case "roleContainer1":
        case "roleContainer2":
        case "roleContainer4":
        case "memberroleContainer": return "Role";
        case "roleContainer5":
        case "roleContainer6": return "Select Role";
        case "selectEntityContainer":
        case "selectEntityContainer2":
        case "reqselectEntityContainer":
        case "reqselectEntityContainer2":
        case "reqselectEntityContainer3": return "Select Entity";
        case "entityDetailOwnershipContainer": return "As of Today";
        case "entityDetailDirectorContainer": return "As of Today";
        case "registeredAgentContainer": return "Filejet and Others";
        case "sopCheckContainer": return "Has Check";
        case "invoiceContainer":
        case "paymentContainer": return "Date Range";
        case "groupUserRoleContainer": return "Filter by Role";
        case "usersAccessContainer":
        case "externalUserContainer": return "Filter by Access";
        case "groupPaymentContainer": return "Available To";
        case "groupContainer": return "Group";
        case "viewContainer": return "View";
        default: return "Status";
      }
    }

    // Recalculate on resize
    window.addEventListener("resize", updateSelectedOptions);
  }

  // 🔁 Register all multi-select dropdowns (safe with check)
  const dropdownConfigs = [
    ["jurisdictionContainer", "jurisdictionDropdown", "jurisdictionSearch", "jurisdiction-checkbox", "jurisdictionSelectAll"],
    ["entityJurisdictionContainer", "entityJurisdictionDropdown", "entityJurisdictionSearch", "entityJurisdiction-checkbox", "entityJurisdictionSelectAll"],
    ["orderJurisdictionContainer", "orderJurisdictionDropdown", "orderJurisdictionSearch", "orderJurisdiction-checkbox", "orderJurisdictionSelectAll"],
    ["entityDetailOwnershipContainer", "entityDetailOwnershipDropdown", "entityDetailOwnershipSearch", "entityDetailOwnership-checkbox"],
    ["entityDetailDirectorContainer", "entityDetailDirectorDropdown", "entityDetailDirectorSearch", "entityDetailDirector-checkbox"],
    ["entityStatusContainer", "entityStatusDropdown", "entityStatusSearch", "entityStatus-checkbox", "entityStatusSelectAll"],
    ["orderStatusContainer", "orderStatusDropdown", "orderStatusSearch", "orderStatus-checkbox", "orderStatusSelectAll"],
    ["taskContainer", "taskDropdown", "taskSearch", "task-checkbox", "taskSelectAll"],
    ["tagContainer", "tagDropdown", "tagSearch", "tag-checkbox"],
    ["orderTaskContainer", "orderTaskDropdown", "orderTaskSearch", "orderTask-checkbox", "orderTaskSelectAll"],
    ["addjurisdictionContainer", "addjurisdictionDropdown", "addjurisdictionSearch", "addjurisdiction-checkbox", "addjurisdictionSelectAll"],
    ["exaddjurisdictionContainer", "exaddjurisdictionDropdown", "exaddjurisdictionSearch", "exaddjurisdiction-checkbox", "exaddjurisdictionSelectAll"],
    ["roleContainer1", "roleDropdown1", "roleSearch1", "role-checkbox1", "roleSelectAll1"],
    ["roleContainer2", "roleDropdown2", "roleSearch2", "role-checkbox2", "roleSelectAll2"],
    ["roleContainer4", "roleDropdown4", "roleSearch4", "role-checkbox4", "roleSelectAll4"],
    ["roleContainer5", "roleDropdown5", "roleSearch5", "role-checkbox5"],
    ["roleContainer6", "roleDropdown6", "roleSearch6", "role-checkbox6"],
    ["memberroleContainer", "memberroleDropdown", "memberroleSearch", "memberrole-checkbox", "memberroleSelectAll"],
    ["annualroleContainer", "annualroleDropdown", "annualroleSearch", "annualrole-checkbox", "annualroleSelectAll", ["CEO"]],
    ["selectEntityContainer", "selectEntityDropdown", "selectEntitySearch", "selectEntity-checkbox"],
    ["selectEntityContainer2", "selectEntityDropdown2", "selectEntitySearch2", "selectEntity-checkbox2"],
    ["reqselectEntityContainer", "reqselectEntityDropdown", "reqselectEntitySearch", "reqselectEntity-checkbox"],
    ["reqselectEntityContainer2", "reqselectEntityDropdown2", "reqselectEntitySearch2", "reqselectEntity-checkbox2"],
    ["reqselectEntityContainer3", "reqselectEntityDropdown3", "reqselectEntitySearch3", "reqselectEntity-checkbox3"],
    ["statusContainer", "statusDropdown", "statusSearch", "status-checkbox", "statusSelectAll", ["Overdue", "Upcoming"]],
    ["RAjurisdictionContainer", "RAjurisdictionDropdown", "RAjurisdictionSearch", "RAjurisdiction-checkbox", "RAjurisdictionSelectAll"],
    ["SOPjurisdictionContainer", "SOPjurisdictionDropdown", "SOPjurisdictionSearch", "SOPjurisdiction-checkbox", "SOPjurisdictionSelectAll"],
    ["registeredAgentContainer", "registeredAgentDropdown", "registeredAgentSearch", "registeredAgent-checkbox"],
    ["sopStatusContainer", "sopStatusDropdown", "sopStatusSearch", "sopStatus-checkbox"],
    ["sopCheckContainer", "sopCheckDropdown", "sopCheckSearch", "sopCheck-checkbox"],
    ["invoiceContainer", "invoiceDropdown", "invoiceSearch", "invoice-checkbox"],
    ["paymentContainer", "paymentDropdown", "paymentSearch", "payment-checkbox"],
    ["groupUserRoleContainer", "groupUserRoleDropdown", "groupUserRoleSearch", "groupUserRole-checkbox"],
    ["usersAccessContainer", "usersAccessDropdown", "usersAccessSearch", "usersAccess-checkbox"],
    ["externalUserContainer", "externalUserDropdown", "externalUserSearch", "externalUser-checkbox"],
    ["groupPaymentContainer", "groupPaymentDropdown", "groupPaymentSearch", "groupPayment-checkbox", "groupPaymentSelectAll"],
    ["groupContainer", "groupDropdown", "groupSearch", "group-checkbox", "groupSelectAll"],
    ["viewContainer", "viewDropdown", "viewSearch", "view-checkbox"],
    ["apiStatusContainer", "apiStatusDropdown", "apiStatusSearch", "apiStatus-checkbox", "apiStatusSelectAll"],
    ["webhookStatusContainer", "webhookStatusDropdown", "webhookStatusSearch", "webhookStatus-checkbox", "webhookStatusSelectAll"],
    ["sharepointStatusContainer", "sharepointStatusDropdown", "sharepointStatusSearch", "sharepointStatus-checkbox", "sharepointStatusSelectAll"],
    ["googleDriveStatusContainer", "googleDriveStatusDropdown", "googleDriveStatusSearch", "googleDriveStatus-checkbox", "googleDriveStatusSelectAll"]
  ];

  dropdownConfigs.forEach(args => setupMultiSelect(...args));
});


// filter end


// external entity table start
$(document).ready(function () {
  let isExternalDashboard = typeof dashboardType !== "undefined" && dashboardType === "external_dashboard";

  let table1 = $("#ra-other-table").DataTable({
    ajax: "data4.json",
    columns: [
      { className: "dt-control", orderable: false, data: null, defaultContent: "" },
      { data: "group" },
      {
        data: "entity_name",
        render: function (data, type, row) {
          // code updated for Dissolved/archived entity
          if (row.id == 17) {
            return `<a href="./entities-details-v1-international.html">${data}</a>`;
          }
          if (row.status.class === 'inactive') {
            return `<a href="./entities-details-v1-inactive.html">${data} ${row.status.class === 'inactive' ? '<span class="icon icon-stop-dark ms-2 m-0 icon-sm" data-toggle="tooltip" data-bs-original-title="<b>Inactivated Date </b> <br>10/14/2023" data-bs-html="true" data-action-type="stop"></span>' : ''}</a>`;
          }
          return `<a href="./entities-details-v2.html">${data}</a>`;
        }
      },
      { data: "type" },
      { data: "jurisdiction" },
      { data: "registrations" },
      ...(!isExternalDashboard ? [{ data: "dbas" }, { data: "business_licenses" }] : []),
      { data: "status", render: renderDotsTable1 }
    ],
    language: {
      processing: '<div  role="status"> </div>',
      emptyTable: '<p class="emptytabledata">No Records Available</p>'
    },
    createdRow: function (row, data) {
      const isInternational = (data.jurisdiction || '') === 'Denmark';
      if (isInternational) $(row).find('td').addClass('text-light-blue');
    },
    order: [[1, "asc"]],
    lengthChange: false,  // Removed pagination
    paging: false,  // Disable pagination
    info: false,    // Hide table info (e.g., "Showing 1 to 10 of 50 entries"
  });

  $("#ra-other-table tbody").on("click", "td.dt-control", function () {
    let tr = $(this).closest("tr");
    let row = table1.row(tr);
    let rowId = row.data().id;

    if (tr.hasClass("expanded-row")) {
      $(`.expanded-content[data-parent="${rowId}"]`).remove();
      tr.removeClass("expanded-row");
    } else {
      let expandedRows = formatExpandedRows(row.data(), rowId, isExternalDashboard);
      tr.after(expandedRows);
      tr.addClass("expanded-row");
    }
  });

  function formatExpandedRows(d, rowId, hideDBAAndLicense) {
    return d.expanded_rows.map((row, index, arr) => `
          <tr class="expanded-content ${index === arr.length - 1 ? 'last-expanded-content' : ''}" data-parent="${rowId}">
              <td></td>
              <td>${row.type === "Domestic" ? d.group : ""}</td> <!-- Show group name only for Domestic -->
              <td>${row.entity_name || d.entity_name}</td>
              <td >${row.type || d.type}</td>
              <td >${row.jurisdiction || d.jurisdiction}</td>
              <td >${row.registrations || d.registrations}</td>
              ${!hideDBAAndLicense ? `<td >${row.dbas ?? d.dbas}</td><td>${row.business_licenses ?? d.business_licenses}</td>` : ""}
              <td><span class="badge badge-${row.status.class}">${row.status.label}</span></td>
          </tr>
      `).join("");
  }
});

function renderDotsTable1(data, type, row) {
  //adding draft badge just for refernce for showcasing on the listing page
  const { ingood, notgood, inactive, unknown, draft } = row.status_count
  return `
      <div class="status-dots">
          ${ingood > 0 ? `<div class="status-dot status-good" data - bs - toggle="tooltip" title = "In Good Standing" >${ingood}</div >` : ""}
          ${notgood > 0 ? `<div class="status-dot status-not-good" data-bs-toggle="tooltip" title="Not Good Standing">${notgood}</div>` : ""}
          ${inactive > 0 ? `<div class="status-dot status-inactive" data-bs-toggle="tooltip" title="Inactive">${inactive}</div>` : ""}
          ${draft > 0 ? `<div class="status-dot status-draft" data-bs-toggle="tooltip" title="Draft">${draft}</div>` : ""}
          ${unknown > 0 ? `<div class="status-dot status-unknown" data-bs-toggle="tooltip" title="Unknown">${unknown}</div>` : ""}
      </div >
  `;
}
// external entity end


// group select dropdown
document.addEventListener("DOMContentLoaded", function () {
  const selects = document.querySelectorAll(".groupSelect");

  function getMaxCharacters(el) {
    const span = Object.assign(document.createElement("span"), {
      style: "visibility:hidden;position:absolute;white-space:nowrap;font:" + getComputedStyle(el).font
    });
    document.body.appendChild(span);
    let maxChars = 0;
    for (let i = 5; i <= 100; i++) {
      span.textContent = "A".repeat(i);
      if (span.offsetWidth > el.clientWidth - 20) break;
      maxChars = i;
    }
    document.body.removeChild(span);
    return maxChars;
  }

  function applyTruncation() {
    selects.forEach(select => {
      const maxLength = getMaxCharacters(select);
      select.querySelectorAll("option").forEach(option => {
        option.title = option.dataset.fullText || option.text;
        option.textContent = option.title.length > maxLength
          ? option.title.slice(0, maxLength) + "..."
          : option.title;
      });
    });
  }

  // Store full text
  selects.forEach(select => {
    select.querySelectorAll("option").forEach(option => {
      option.dataset.fullText = option.text;
    });
  });

  // Delay to ensure layout is calculated correctly
  setTimeout(() => {
    applyTruncation();
    window.addEventListener("resize", applyTruncation);
  }, 100); // Try increasing if needed
});


// entity details table start
$(document).ready(function () {

  // entity detail Registration Table
  $("#entitydetails-registration-table").DataTable({
    ajax: {
      url: "data5.json",
      dataSrc: 'registration_data'
    },
    language: {
      processing: '<div  role="status"> </div>',
      emptyTable: '<p class="emptytabledata">No Records Available</p>'
    },
    processing: true,
    scrollX: true,
    scrollY: false,
    columns: [
      { data: "entity_name" },
      { data: "type" },
      { data: "jurisdiction" },
      { data: "registrations" },
      { data: "entity_file" },
      {
        data: "status", render: function (data, type, row) {
          return `<span class="badge badge-${row.status.class}">${row.status.label}</span>`
        }
      },
      {
        data: null, render: function (data, type, row) {
          return `<span class="d-inline-block ms-3" role="button" data-bs-toggle="modal" data-bs-target="#archiveJuridication" data-toggle="tooltip" aria-label="Archive" data-bs-original-title="Archive">
                <span class="icon icon-stop-line m-0"></span>
            </span>`;
        }
      }
    ],
    createdRow: function (row, data) {
      const isForeign = (data.registrations || '').toLowerCase() === 'foreign';
      if (isForeign) $(row).find('td').addClass('text-light-blue');
    },
    order: [[0, "asc"]],
    lengthChange: false,  // Removed pagination
    paging: false,  // Disable pagination
    info: false,    // Hide table info (e.g., "Showing 1 to 10 of 50 entries"
  });

  // entity detail Business Table
  $("#entitydetails-business-table").DataTable({
    ajax: {
      url: "data5.json",
      dataSrc: 'business_license_data'
    },
    language: {
      processing: '<div  role="status"> </div>',
      emptyTable: '<p class="emptytabledata">No Records Available</p>'
    },
    scrollX: true,
    scrollY: false,
    columns: [
      {
        data: "license_Name", render: function (data, type, row) {
          return `<a href="./business-licences.html">${data}</a>`;
        }
      },
      { data: "city_county" },
      { data: "registration_date" },
      { data: "license" },
      { data: "entity_name" },
      { data: "state" },
      { data: "renewal_date" },
      {
        data: "status", render: function (data, type, row) {
          return `<span class="badge badge-${row.status.class}">${row.status.label}</span>`
        }
      }
    ],
    order: [[0, "asc"]],
    lengthChange: false,  // Removed pagination
    paging: false,  // Disable pagination
    info: false,    // Hide table info (e.g., "Showing 1 to 10 of 50 entries"
  });

  // entity detail DBAS Table
  $("#entitydetails-dbas-table").DataTable({
    ajax: {
      url: "data5.json",
      dataSrc: 'dbas_data'
    },
    language: {
      processing: '<div  role="status"> </div>',
      emptyTable: '<p class="emptytabledata">No Records Available</p>'
    },
    scrollX: true,
    scrollY: false,
    columns: [
      {
        data: "fictitious_trade_name", render: function (data, type, row) {
          return `<a href="./trade.html">${data}</a>`;
        }
      },
      { data: "registration_date" },
      { data: "registration_number" },
      { data: "entity_name" },
      { data: "county" },
      { data: "state" },
      { data: "renewal_date" },
      {
        data: "status", render: function (data, type, row) {
          return `<span class="badge badge-${row.status.class}">${row.status.label}</span>`
        }
      }
    ],
    order: [[0, "asc"]],
    lengthChange: false,  // Removed pagination
    paging: false,  // Disable pagination
    info: false,    // Hide table info (e.g., "Showing 1 to 10 of 50 entries"
  })

  // entity detail Business Table
  $("#entitydetails-ownership-table").DataTable({
    ajax: {
      url: "data5.json",
      dataSrc: 'ownership_data'
    },
    language: {
      processing: '<div  role="status"> </div>',
      emptyTable: '<p class="emptytabledata">No Records Available</p>'
    },
    scrollX: true,
    scrollY: false,
    columns: [
      { data: "owner" },
      { data: "primary_owner" },
      { data: "ownership_perc" },
      { data: "start_date" },
      { data: "end_date" },
      {
        data: null, render: function (data, type, row) {
          return `
  <div class="d-flex align-items-center">
            <span data-toggle="tooltip" data-bs-original-title="EDIT" class="me-1 me-md-2 d-inline-block" role="button" data-bs-toggle="modal" data-bs-target="#edit-owner-modal">
              <span class="icon icon-entity-edit m-0"></span>
            </span>
            <span data-toggle="tooltip" data-bs-original-title="DELETE" class="me-1 me-md-2 d-inline-block" role="button" data-bs-toggle="modal" data-bs-target="#delete-modal">
              <span class="icon icon-entity-delete m-0"></span>
            </span>
          </div>
          `
        }
      }
    ],
    order: [[0, "asc"]],
    lengthChange: false,  // Removed pagination
    paging: false,  // Disable pagination
    info: false,    // Hide table info (e.g., "Showing 1 to 10 of 50 entries"
  });

  // entity detail Director Table
  $("#entitydetails-director-table").DataTable({
    ajax: {
      url: "data5.json",
      dataSrc: 'director_data'
    },
    language: {
      processing: '<div  role="status"> </div>',
      emptyTable: '<p class="emptytabledata">No Records Available</p>'
    },
    scrollX: true,
    scrollY: false,
    columns: [
      { data: "name" },
      { data: "role" },
      { data: "email" },
      { data: "start_date" },
      { data: "end_date" },
      {
        data: null, render: function () {
          return `<input class="d-flex form-check-input" type="checkbox" />`;
        }
      },
      {
        data: null, render: function () {
          return `
          <div class="d-flex align-items-center">
            <span data-toggle="tooltip" data-bs-original-title="EDIT" class="me-1 me-md-2 d-inline-block" role="button" data-bs-toggle="modal" data-bs-target="#edit-stakeholder-modal" aria-label="editStakeHolder"">
              <span class="icon icon-entity-edit m-0"></span>
            </span>
            <span data-toggle="tooltip" data-bs-original-title="DELETE" class="me-1 me-md-2 d-inline-block" role="button" data-bs-toggle="modal" data-bs-target="#delete-modal">
              <span class="icon icon-entity-delete m-0"></span>
            </span>
          </div>
          `;
        }
      }
    ],
    order: [[0, "asc"]],
    lengthChange: false,  // Removed pagination
    paging: false,  // Disable pagination
    info: false,    // Hide table info (e.g., "Showing 1 to 10 of 50 entries"
  });

  $('#entitydetails-opentask-table').DataTable({
    scrollX: true,
    scrollY: false,
    language: {
      processing: '<div  role="status"> </div>',
      emptyTable: '<p class="emptytabledata">No Records Available</p>'
    },
    order: [[0, "asc"]],
    lengthChange: false,  // Removed pagination
    paging: false,  // Disable pagination
    info: false,    // Hide table info (e.g., "Showing 1 to 10 of 50 entries"
  })

  $('#entitydetails-orders-table').DataTable({
    scrollX: true,
    scrollY: false,
    language: {
      processing: '<div  role="status"> </div>',
      emptyTable: '<p class="emptytabledata">No Records Available</p>'
    },
    order: [[0, "asc"]],
    lengthChange: false,  // Removed pagination
    paging: false,  // Disable pagination
    info: false,    // Hide table info (e.g., "Showing 1 to 10 of 50 entries"
  })

  // Trigger or route to associated tabs
  $('.tab-trigger').on('click', function () {
    const target = $(this).data('bs-target');
    $(`[data-bs-toggle="tab"][data-bs-target="${target}"]`).tab('show');
  });

});

//document table v2 initialization code with subfolder logic
$(document).ready(function () {
  const table = $("#entitydetails-documents-table").DataTable({
    ajax: {
      url: "data5.json",
      dataSrc: 'documents_data',
    },
    language: {
      processing: '<div  role="status"> </div>',
      emptyTable: '<p class="emptytabledata">No Records Available</p>'
    },
    createdRow: function (row, data, dataIndex) {
      $(row).addClass('parent editable-parent');
      $(row).attr('data-type', data.type);
      $(row).attr('data-id', data.id);

      if (['inactive', 'archived'].includes(data.folder_status.toLowerCase())) {
        $(row).attr('disabled', true).find('td').addClass('disabled-column')
      }
    },
    scrollX: true,
    scrollY: false,
    columns: [
      {
        data: null, render: function (data, type, row) {
          return `<input class="d-flex form-check-input row-select" type="checkbox" value="${row?.id}">`;
        }
      },
      {
        data: "name", render: function (data, type, row) {
          return `
         <div class="d-flex align-items-center gap-3">
          <button class="dt-control ${!row?.expanded_rows ? "no-control" : ""} m-0" role="button"></button>
          <div class="d-flex align-items-center gap-2"
            role="button" data-bs-target="#folderflyout-modal" data-bs-toggle="modal">
            <span class="icon ${row?.type === "state" ? "icon-folder-upload-danger" : "icon-folder-upload-purple"} icon-md flex-shrink-0 m-0"></span>
            <span class="input-item text-break">${data}</span>
          </div>
         </div>
        `;
        }
      },
      {
        data: "tags", render: function (data, type, row) {
          return renderTagsOnRow(data)
        }
      },
      {
        data: "modified_by", render: function (data, type, row) {
          return row.modified_by === "filejet" ? null : `<span class="text-break">${data}</span>`;
        }
      },
      {
        data: "date_modified", render: function (data, type, row) {
          return row.modified_by === "filejet" ? null : data;
        }
      },
      // {
      //   data: "sync_status", render: function (data, type, row) {
      //     return `
      //     <div class="d-flex align-items-center gap-1">
      //       <span class="icon ${data === "Synced" ? "icon-file-synced" : "icon-file-error"} icon-md m-0"></span>
      //       <span>${data}</span>
      //     </div>
      //     `;
      //   }
      // },
      {
        data: null, render: function (data, type, row) {
          if (row?.type === "custom") {
            return `
          <div class="d-flex align-items-center">
            <span role="button" tabindex="0" class="edit-content ${['inactive', 'archived'].includes(row.folder_status.toLowerCase()) ? 'icon-disabled' : ''}" > 
              <span data-toggle="tooltip" aria-label="EDIT" data-bs-original-title="EDIT" 
                class="icon icon-entity-edit me-1 me-md-2"></span>
            </span>
            <span role="button" tabindex="0" class="save-content"> 
              <span data-toggle="tooltip" aria-label="SAVE" data-bs-original-title="SAVE" 
                class="icon icon-save me-1 me-md-2"></span>
            </span>
             
            <span role="button" tabindex="0" class="${['inactive', 'archived'].includes(row.folder_status.toLowerCase()) ? 'icon-disabled' : ''}" data-bs-toggle="modal" data-bs-target="#delete-modal">
              <span data-toggle="tooltip" aria-label="DELETE" data-bs-original-title="DELETE" 
                class="icon icon-entity-delete me-1 me-md-2"></span> 
            </span>
          </div>
          `
          }
          return null;
        }
      }
    ],
    order: [[1, "asc"]],
    lengthChange: false,  // Removed pagination
    paging: false,  // Disable pagination
    info: false,    // Hide table info (e.g., "Showing 1 to 10 of 50 entries"
  });

  // Folder/SUbfolder like structure logic 
  $("#entitydetails-documents-table tbody").on("click", "td .dt-control", function (e) {
    e.preventDefault();
    e.stopPropagation();
    if ($('#contextmenu').hasClass('show')) {
      $('#contextmenu').removeClass('show')
    };
    let tr = $(this).closest("tr");
    let dataId = tr.data('id') || "";
    let row = table.row(tr);
    let rowId = row?.data()?.id || $(tr).data('level-id');


    if (tr.hasClass("expanded-row")) {
      collapseRow(rowId);
      tr.removeClass("expanded-row");
    } else {
      let parentData = dataId ? table.row($(`tr.parent[data-id=${dataId}]`).first())?.data() : row?.data();
      const rowData = findChildData(parentData, n => n?.id === rowId);
      let expandedRowContent = formatChildRows(rowData, rowId, dataId, tr.find('.row-select').is(":checked"));
      tr.after(expandedRowContent);
      tr.addClass("expanded-row");
    }
    // table.columns.adjust();
    applyTagOverflow(true);
    applyAlternateRowStyling("entitydetails-documents-table");

    const parentPadding = parseInt($(tr).children('td.doc_indent').css('padding-left'), 10) || 0;
    $(`.expanded-content[data-parent="${rowId}"]`).each(function () {
      if (parentPadding === 0) return;
      $(this).children('td.doc_indent')[0].style.setProperty('padding-left', parentPadding + 30 + 'px', 'important');
    });
  });


  // Remove expand-row on sorting 
  table.on('order.dt draw.dt', function () {
    $(this).find(".expanded-row").each((_, element) => {
      element.classList.remove("expanded-row");
    });
  })

  // function to find child Data
  function findChildData(data, cb) {
    const stack = [data];
    while (stack.length) {
      const node = stack.pop();
      if (cb(node)) return node;
      if (node.expanded_rows) {
        stack.push(...node.expanded_rows);
      }
    }
    return null;
  }

  // function collapseRow based on clicked row ID
  function collapseRow(parentId) {
    $(`.expanded-content[data-parent="${parentId}"]`).each(function (index, el) {
      const row = $(el);
      if (row.hasClass("expanded-row")) {
        const subFolderId = row.data('level-id');
        collapseRow(subFolderId);
      }
      row.remove();
      row.removeClass("expanded-row")
    });

    const tableContainer = $('.entityDetailDocumentsTableV2');
    const allCheckbox = tableContainer.find('td:not(.disabled-column) .row-select');
    const checkedCheckbox = allCheckbox.filter(':checked').length;

    const selectAll = tableContainer.find('#document-clear-all');
    if (checkedCheckbox === 0) {
      selectAll.prop('checked', false).removeClass("icon-optional-check").trigger('change');
    }
  }

  // get expanded row structure
  function formatChildRows(data, parentId, dataId = "", parentCheckboxIsChecked) {
    return data.expanded_rows.map((row, index, arr) =>
      `
        <tr class="expanded-content editable-parent" data-parent="${parentId}" data-level-id="${row?.id || ""}" data-id="${dataId}" data-type="${row.type}">
          <td>
            <input class="d-flex form-check-input row-select" type="checkbox" value="${row?.id}" ${parentCheckboxIsChecked ? "checked" : ""} >
          </td>
          <td class="doc_indent">
            ${row?.type !== "file"
        ?
        `<div class="d-flex align-items-center gap-3">
                      <button class="dt-control ${!row?.expanded_rows ? "no-control" : ""} m-0" role="button"></button>
                      <div class="d-flex align-items-center gap-2"
                      role="button" data-bs-target="#folderflyout-modal" data-bs-toggle="modal">
                          <span class="icon icon-folder-upload-purple icon-md flex-shrink-0 m-0"></span>
                          <span class="input-item text-break">${row.name}</span>
                      </div>
                  </div>`
        :
        `<div class="d-flex">
                  <div class="d-flex align-items-center gap-2"
                  role="button" data-bs-target="#documentflyout-modal" data-bs-toggle="modal">
                    <span class="icon icon-document-gray icon-md flex-shrink-0 m-0"></span>
                    <span class="input-item text-break">${row.name}</span>
                  </div>
                </div>`}
              </td>
              <td >${renderTagsOnRow(row.tags)}</td>
              <td> <span class="text-break">${row.modified_by || data.modified_by}</span></td>
              <td >${row.date_modified}</td>
              ${null && `<td >
                <div class="d-flex align-items-center gap-1">
                  <span class="icon ${row.sync_status === "Synced" ? "icon-file-synced" : "icon-file-error"} icon-md m-0"></span>
                  <span>${row.sync_status}</span>
                </div>
              </td>`}
              <td>
                <div class="d-flex align-items-center">
                  <span role="button" tabindex="0" class="edit-content ${row?.type !== "file" ? row.isEditable ? "" : "icon-disabled" : ""}"> 
                    <span data-toggle="tooltip" aria-label="EDIT" data-bs-original-title="EDIT" 
                    class="icon icon-entity-edit me-1 me-md-2"></span>
                  </span>
                  <span role="button" tabindex="0" class="save-content"> 
                    <span data-toggle="tooltip" aria-label="SAVE" data-bs-original-title="SAVE" 
                      class="icon icon-save me-1 me-md-2"></span>
                  </span>
                  <span role="button" tabindex="0" class="delete-btn  ${row?.type !== "file" ? row.isDeleteable ? "" : "icon-disabled" : ""}" data-bs-toggle="modal" data-bs-target="#delete-modal"> 
                    <span data-toggle="tooltip" aria-label="DELETE" data-bs-original-title="DELETE" 
                      class="icon icon-entity-delete me-1 me-md-2"></span>
                  </span>
                </div>
              </td>
          </tr>
      `
    ).join("");
  }

  table.on('column-sizing.dt', function () {
    applyTagOverflow(true);
  })

})

//function to render tags
function renderTagsOnRow(tagdata, maxTag = 4) {
  const tagWrapper = document.createElement("div");
  tagWrapper.className = "d-flex gap-1 align-items-center d-tag-wrapper";
  tagWrapper.style.whiteSpace = "nowrap";
  tagWrapper.style.overflow = "hidden";

  tagdata.forEach((value, index) => {
    const span = document.createElement("span");
    span.className = "badge d-tag";
    span.style.backgroundColor = value.tagColor;
    span.style.color = value.textColor;
    span.innerText = value.tagName;
    tagWrapper.appendChild(span);
  })

  // +N placeholder (keeping empty for now will alter while table draws)

  const span = document.createElement("span");
  span.innerHTML = `
        <span class="badge text-black d-tag-more d-none" style="background-color:#E6E8EC;"></span>
      `;
  tagWrapper.appendChild(span);

  return tagWrapper.outerHTML;
}

function applyTagOverflow(isTableScrollable = false, row = '') {

  const tagWrappers = row ? $(row).find('td .d-tag-wrapper') : $('.d-tag-wrapper')

  tagWrappers.each(function () {
    const wrapper = $(this);
    const td = wrapper.closest('td');

    const tags = wrapper.find('.d-tag');
    const moreBadge = wrapper.find('.d-tag-more');

    const colIndex = td[0].cellIndex;

    const parent = isTableScrollable ? td.closest('.dataTables_scroll') : td.closest('.dataTable');

    const th = isTableScrollable ? parent.find('.dataTables_scrollHeadInner table thead th').eq(colIndex) : parent.find('thead th').eq(colIndex);

    let usedWidth = 0;
    let hiddenCount = 0;

    tags.css('display', 'inline-block');
    moreBadge.addClass('d-none').text("");

    const colWidth = th.width() - 50;

    tags.each(function () {
      let tag = $(this);

      let tagWidth = tag.outerWidth(true);

      if (usedWidth + tagWidth > colWidth) {
        tag.css('display', 'none');
        hiddenCount++;
      } else {
        usedWidth += tagWidth;
      }
    });

    if (hiddenCount > 0) {
      moreBadge.text('+' + hiddenCount).removeClass('d-none')
    }
  })
}

// function to keep alternative row design
function applyAlternateRowStyling(id) {
  const rows = $(`#${id} tbody tr`);
  rows.removeClass('odd even');
  rows.each(function (index) {
    $(this).addClass(index % 2 === 0 ? 'odd' : 'even');
  });
}

// filjet services table initialization code 
$(document).ready(function () {
  const table = $("#entitydetails-services-table").DataTable({
    ajax: {
      url: "data5.json",
      dataSrc: 'services_data'
    },
    language: {
      processing: '<div  role="status"> </div>',
      emptyTable: '<p class="emptytabledata">No Records Available</p>'
    },
    scrollX: true,
    scrollY: false,
    columns: [
      { data: "entity_name" },
      { data: "jurisdiction" },
      { data: "service" },
      {
        data: "isEnabled", render: function (data, type, row) {
          return `<input id="" class="d-flex form-check-input" type="checkbox" ${data && "checked"} />`
        }
      },
      { data: "renewal_date" },
      {
        data: null, render: function (data, type, row) {
          return `<a href="javascript:void(0)" role="button" data-bs-toggle="modal" data-bs-target="#disableService-modal">Disable</a>`;
        }
      }
    ],
    order: [[0, "asc"]],
    lengthChange: false,  // Removed pagination
    paging: false,  // Disable pagination
    info: false,    // Hide table info (e.g., "Showing 1 to 10 of 50 entries"
  })
})

//adjusting table on tabs change
$(document).on('shown.bs.tab shown.bs.modal', function () {

  const entityDetailsTables = ["entitydetails-registration-table", "entitydetails-business-table", "entitydetails-dbas-table",
    "entitydetails-ownership-table", "entitydetails-director-table", "entitydetails-opentask-table", "entitydetails-orders-table", "entitydetails-services-table"]

  entityDetailsTables.forEach((tableId) => $(`#${tableId}`).DataTable().columns.adjust())


  const tabsSelect = [
    { id: "editOwner-select_1", placeholder: "Select Entity" },
    { id: "editOwner-select_2", placeholder: "Select Entity Type" },
    { id: "editOwner-select_3", placeholder: "Select State" },
    { id: "addOwner-select_1", placeholder: "Select Entity" },
    { id: "addOwner-select_2", placeholder: "Select Entity Type" },
    { id: "addOwner-select_3", placeholder: "Select State" },
  ]

  tabsSelect.forEach(select => {
    $(`.tab-content #${select.id}.select2`).select2({
      dropdownParent: $(`#${select.id}`).closest("fieldset"),
      placeholder: select.placeholder
    });
  })

  $('.tab-content .select2').on('select2:open select2:select', () => {
    $('.select2-search__field').attr('placeholder', 'Search...');
  });
});


// context menu logic start
$(function () {
  const contextMenu = $('#contextmenu').get(0);
  $(".entityDetailDocumentsTableV2 .dataTables_scrollBody").on("contextmenu", "tr>td:nth-child(2)", function (e) {
    e.preventDefault();
    e.stopPropagation()
    this.hidden = false;
    contextMenu.classList.add("show");
    const menuWidth = contextMenu.offsetWidth;
    const menuHeight = contextMenu.offsetHeight;

    // Get viewport dimensions
    let windowWidth = window.innerWidth || document.documentElement.clientWidth;
    let windowHeight = window.innerHeight || document.documentElement.clientHeight;

    // Calculating the 'left' position
    let leftPos = e.clientX;
    if (leftPos + menuWidth > windowWidth) {
      leftPos = e.clientX - menuWidth;
    }

    // Calculating the 'top' position
    let topPos = e.clientY;
    if (topPos + menuHeight > windowHeight) {
      topPos = e.clientY - menuHeight;
    }

    // Set the menu's position
    contextMenu.style.left = `${leftPos}px`;
    contextMenu.style.top = `${topPos}px`;
  });

  $(this).on('contextmenu click scroll', function (e) {
    if (contextMenu?.classList.contains("show")) {
      contextMenu.classList.remove('show');
    }
  })
});

// Logic for intializeing date and format date 
$(document).ready(function () {

  function formatAsOfDate(date) {
    if (!date) return '';
    const today = moment().startOf('day');
    const picked = moment(date).startOf('day');
    if (picked.isSame(today, 'day')) {
      return 'As of Today';
    }
    return 'As of ' + picked.format('MM/DD/YYYY');
  }

  function initializeTableFilterDatePicker(selector) {
    let $dateInput = $(selector);
    $dateInput.datepicker({
      format: 'mm/dd/yyyy',
      autoclose: true
    })
    $dateInput.on('hide', function () {
      const date = $(this).datepicker('getDate');
      $(this).val(formatAsOfDate(date));
      $(this).closest('.asofcalender-wrapper').find('.remove-calenderdate').show();
    });
  }

  initializeTableFilterDatePicker('.asofdatepicker');

  $(this).on('click', ".remove-calenderdate", function () {
    const $wrapper = $(this).closest('.asofcalender-wrapper');
    const $input = $wrapper.find('.asofdatepicker');

    // Clear input value
    $input.val('');

    $(this).hide();
  })
});


// function for adding editable functionality to folder/docuemnt name and make editable content 
function editSaveableContent() {
  $(document).off('click', '.edit-content').on('click', '.edit-content', function (e) {
    e.preventDefault();
    e.stopPropagation();
    $('.tooltip').remove();
    $(this).hide();
    $(this).parents('.editable-parent').find('.input-item').attr('contentEditable', true).css('border', '1px solid #ccc').focus();
    $(this).parents('.editable-parent').find('.save-content').show();
  });

  $(document).off('click', '.save-content').on('click', '.save-content', function (e) {
    e.preventDefault();
    e.stopPropagation();
    $(this).hide();
    const $editableItem = $(this).parents('.editable-parent').find('.input-item');
    $editableItem.removeAttr('contentEditable', true).css('border', '0px solid #ccc');
    if ($editableItem.scrollTop()) $editableItem.animate({ scrollTop: 0 }, 100);
    $(this).parents('.editable-parent').find('.edit-content').show();
  });
}

// logic for description clamp Text 
$(function () {
  const desCont = $('.descriptionContent').get(0);

  clampText(desCont);

  $(window).on('resize', function () {
    clampText(desCont)
  })
})

function editDescriptionContent() {
  $(document).off('click', '.edit-desc-content').on('click', '.edit-desc-content', function (e) {
    e.preventDefault();
    e.stopPropagation();
    $('.tooltip').remove();
    $(this).hide();
    const $editableItem = $(this).parents('.editable-desc-parent').find('.input-desc-item');

    $editableItem.data('trimmedText', $editableItem.text().trim())

    $editableItem.text($editableItem.attr('data-full-text').trim());

    $editableItem.attr('contentEditable', true).css('border', '1px solid #ccc').focus();
    $(this).parents('.editable-desc-parent').find('.save-desc-content').show();
  });


  $(document).off('click', '.save-desc-content').on('click', '.save-desc-content', function (e) {
    e.preventDefault();
    e.stopPropagation();
    $(this).hide();
    const $editableItem = $(this).parents('.editable-desc-parent').find('.input-desc-item');

    const newText = $editableItem.text().trim();
    const oldFullText = $editableItem.attr('data-full-text')?.trim() || '';

    if (oldFullText === newText) {
      $editableItem.text($editableItem.data('trimmedText'));
    } else {
      $editableItem.attr('data-full-text', newText);
      clampText($editableItem.get(0));
    }


    $editableItem.removeAttr('contentEditable', true).css('border', '0px solid #ccc');
    if ($editableItem.scrollTop()) $editableItem.animate({ scrollTop: 0 }, 100);

    $(this).parents('.editable-desc-parent').find('.edit-desc-content').show();

  });
}

function clampText(element) {

  let originalText = element.dataset.fullText.trim();

  element.textContent = originalText;

  if (element.scrollHeight <= element.clientHeight) {
    return;
  }

  let words = originalText.split(" ");
  let start = 0;
  let end = words.length;
  let clampedText = "";

  while (start <= end) {
    let mid = Math.floor((start + end) / 2);
    element.textContent = words.slice(0, mid).join(" ");

    if (element.scrollHeight <= element.clientHeight) {
      clampedText = words.slice(0, mid).join(" ");
      start = mid + 1;
    } else {
      end = mid - 1;
    }
  }

  element.textContent = clampedText.slice(0, clampedText.length - 3).replace(/\s+$/, '') + "...";
}

editDescriptionContent();

editSaveableContent();

// code for multiple file upload and drag & drop
function multipleFileUploadInput() {
  document.querySelectorAll(".dropupload-zone__prompt").forEach(function (inputElement, index) {
    const dropZoneElement = inputElement.closest('.dropupload-zone');
    dropZoneElement.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropZoneElement.classList.add("dragupload-over");
    })

    $(dropZoneElement).on("dragend dragleave", function () {
      dropZoneElement.classList.remove("dragupload-over");
    })

    dropZoneElement.addEventListener("drop", (e) => {
      e.preventDefault();
      dropZoneElement.classList.remove("dragupload-over");
    });
  });
}

// function for listing upload/drag & drop files
// function updateUploadFileList(dropZoneElement, index, files) {
//   let mainWrapperElement = dropZoneElement.closest("form")
//   let uploadFileListElement = document.querySelector(`#uploadFilelist_${index}`);

//   if (!uploadFileListElement) {
//     uploadFileListElement = document.createElement("div");
//     uploadFileListElement.className = "uploadfilelist-wrapper m-0 mb-4 p-3 bg-white rounded-2";
//     uploadFileListElement.id = `uploadFilelist_${index}`;
//     mainWrapperElement.append(uploadFileListElement)
//   }
//   const htmlContent = [...files].map((item, index) => {
//     let filename = item.name.split(".");
//     let ext = filename.pop();
//     filename = filename.join("")
//     return `<div class="uploadfilelist-item editable-parent">
//               <div class="uploadfile-info">
//                 <span class="icon ${ext === "pdf" ? "icon-pdf-file icon-lg" : "icon-document-gray icon-lg"} m-0"></span>
//                 <div class="d-flex flex-column"> 
//                   <span class="text-capitalize input-item">${filename}</span>
//                   <span class="context">Loream iplslum</span>
//                 </div>
//               </div>
//               <div class="action">
//                 <span class="icon icon-new-edit edit-content icon-lg m-0" data-toggle="tooltip"
//                   aria-label="EDIT" data-bs-original-title="EDIT"></span>
//                 <span class="icon icon-save-purple save-content icon-lg m-0"
//                   data-toggle="tooltip" aria-label="SAVE" data-bs-original-title="SAVE"></span>
//                 <span class="icon icon-new-delete icon-lg m-0" data-toggle="tooltip"
//                   aria-label="DELETE" data-bs-original-title="DELETE"></span>
//               </div>
//             </div>`;
//   }).join("");
//   uploadFileListElement.innerHTML += htmlContent;
// }
multipleFileUploadInput();


if (typeof Dropzone !== "undefined") {
  Dropzone.autoDiscover = false;
}

$(function () {
  $('[data-plugin="dropzone"]').each(function () {
    let dropzoneContainer = $(this)
    let previewSelector = dropzoneContainer.data('previewsContainer');
    let uploadTemplate = dropzoneContainer.data('uploadPreviewTemplate');

    let opts = {
      url: '/',
      previewsContainer: previewSelector,
      previewTemplate: $(uploadTemplate).html(),
      init: function () {
        this.on('addedfile', function (file) {
          const previewEl = file.previewElement;
          if (!previewEl) return;

          const typeEl = previewEl.querySelector('[data-type]');
          if (!typeEl) return;


          let iconClass = '';

          if (file.type === 'application/pdf') {
            iconClass = 'icon-pdf-file';
          }
          else {
            iconClass = 'icon-document-gray';
          }

          typeEl.classList.add(iconClass);

          $(previewSelector).removeClass('d-none');
        }).on('uploadprogress', function (file, progress, bytesSent) {
        }).on('removedfile', function (file) {
          const btn = $(file.previewElement).find('[data-dz-remove]');
          const tooltip = bootstrap.Tooltip.getInstance(btn);
          if (tooltip) {
            tooltip.dispose();
          }


          if (this.files.length === 0) {
            $(previewSelector).addClass('d-none');
          }
        })
      }

    }


    dropzoneContainer.dropzone(opts);
  });

})

//separating document table column adjusment
$(document).on('shown.bs.tab', function () {
  $("#entitydetails-documents-table").DataTable().columns.adjust();
});

//handle row click to show document/folder information
$(document).ready(function () {

  $(document).on('show.bs.modal', function (e) {
    const link = $(e.relatedTarget);
    if (link.find('.input-item').attr('contentEditable')) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    const activeRow = $(link).closest('tr');

    activeRow.addClass("rowSelect");
  });

  $(document).on('hidden.bs.modal', function () {
    const activeRow = $('tr.rowSelect');
    if (activeRow) {
      activeRow.removeClass('rowSelect');
    }
  })

  // let activeRow = null;
  // $(".entityDetailDocumentsTableV2 tbody").on('click', 'tr>td:nth-child(2)', function (e) {
  //   if ($('#contextmenu').hasClass('show')) return;
  //   if($(this).find('.input-item').attr('contenteditable')) return;
  //   if (activeRow) {
  //     $(activeRow).removeClass("rowSelect")
  //   }
  //   activeRow = $(this).closest('tr');
  //   if ($(activeRow).attr('data-type') === "file") {
  //     $('#documentflyout-modal').modal("show");
  //   } else {
  //     $('#folderflyout-modal').modal("show");
  //   }

  //   $(activeRow).addClass("rowSelect");
  // });

  //Listen for the modal close event
  // $('#documentflyout-modal').on('hidden.bs.modal', function () {
  //   // When the modal is completely hidden, remove the class from the active row
  //   if (activeRow) {
  //     $(activeRow).removeClass('rowSelect');
  //     activeRow = null; // Clear the reference
  //   }
  // });

  // $('#folderflyout-modal').on('hidden.bs.modal', function () {
  //   // When the modal is completely hidden, remove the class from the active row
  //   if (activeRow) {
  //     $(activeRow).removeClass('rowSelect');
  //     activeRow = null; // Clear the reference
  //   }
  // })
})

// logic for document tabs select checkbox to download doc or folders
$(function () {

  const tableContainer = $('.entityDetailDocumentsTableV2');
  multiSelectRow(tableContainer)
});

function multiSelectRow(tableContainer) {
  const CHECKBOX_SELECTOR = 'td:not(.disabled-column) .row-select';

  function getAllCheckboxes() {
    return tableContainer.find(CHECKBOX_SELECTOR);
  }

  function getCheckedCheckboxes() {
    return tableContainer.find(CHECKBOX_SELECTOR + ':checked');
  }

  // Select All Checkbox  
  tableContainer.on('change', "#document-clear-all", function () {
    const isChecked = $(this).prop('checked');

    getAllCheckboxes().prop('checked', isChecked);

    $(this).removeClass('icon-optional-check');

    toggleDownloadButton();
  })

  // row checkbox event handle

  tableContainer.on('change', '.row-select', function () {
    const checkbox = $(this);
    const row = checkbox.closest('tr');
    const isChecked = $(this).prop("checked");

    let levelId = row.hasClass("parent") ? row.data('id') : row.data('levelId');
    toggleChildren(row, isChecked, levelId);
    updateParent(row);
    updateSelectAllState();
    toggleDownloadButton();
  })

  // update children checkbox
  function toggleChildren(row, isChecked, levelId) {
    if (!levelId) return;

    const children = tableContainer.find(`tr[data-parent="${levelId}"]`);

    if (!children.length) return;

    children.find(CHECKBOX_SELECTOR).prop('checked', isChecked);

    // Parent -> toggle direct children
    children.each(function () {
      const childlevelId = $(this).data('levelId');
      toggleChildren($(this), isChecked, childlevelId);
    })
  }

  // update parent
  function updateParent(row) {
    const parentId = row.data('parent');

    if (parentId === undefined || parentId === null) return;

    const checkbox = tableContainer.find(`tr.expanded-content[data-parent="${parentId}"] ${CHECKBOX_SELECTOR}`);

    if (!checkbox.length) return;

    const totalCheckbox = checkbox.length;
    const checkedCheckbox = checkbox.filter(':checked').length;


    let parentRow = tableContainer.find(`tr.expanded-content[data-level-id="${parentId}"]`);

    if (parentRow.length === 0) {
      parentRow = tableContainer.find(`tr.parent[data-id="${parentId}"]`)
    }

    const parentCheckbox = parentRow.find('.row-select');

    if (checkedCheckbox === totalCheckbox) {
      parentCheckbox.prop('checked', true);
    } else {
      parentCheckbox.prop('checked', false);
    }

    updateParent(parentRow);
  }


  // select all state change

  function updateSelectAllState() {
    const allCheckbox = getAllCheckboxes();
    const totalCheckbox = allCheckbox.length;
    const checkedCheckbox = allCheckbox.filter(':checked').length;

    const selectAll = tableContainer.find('#document-clear-all');

    if (checkedCheckbox === totalCheckbox) {
      selectAll.prop('checked', true).removeClass("icon-optional-check");
    }
    else if (checkedCheckbox === 0) {
      selectAll.prop('checked', false).removeClass("icon-optional-check");
    }
    else {
      selectAll.prop('checked', true).addClass("icon-optional-check");
    }
  }

  // hide or show download button based on checkbox being checked
  function toggleDownloadButton() {
    const hasNoCheckedCheckbox = getCheckedCheckboxes().length === 0;
    $('.downloadBtn').toggleClass('d-none', hasNoCheckedCheckbox);
  }
}

// function to handle tags creation and apply custom tags with remove option

function initTagSelect(context) {
  $(context).find('.tagselect').each(function () {
    const tagSelect = $(this);
    if (tagSelect.data('select2')) return;
    tagSelect.select2({
      tags: true,
      width: '100%',
      placeholder: 'Select or Create Tag',
      dropdownParent: context,
      createTag: function (params) {
        const term = params.term.trim();
        return { id: term, text: term, newTag: true };
      },
      templateResult: function (data) {
        return data.newTag ? "Create new Tag - " + data.text : data.text;
      }
    });
  })
}

document.addEventListener("DOMContentLoaded", function () {
  // Select2 Initialization
  // attach initTagselect on modal open event 
  $(document).on('shown.bs.modal', function (e) {
    initTagSelect(e.target);
  });

  $(document).on('select2:open', '.tagselect', () => {
    $('.select2-search__field').attr('placeholder', 'Search...');
  });

  // color picker functionality 
  $(document).on('input change', '.tag-color-picker', function () {
    const $picker = $(this);
    const tagContainer = $picker.closest(".modal-tags-container");
    const tagColorPicker_wrapper = $picker.closest(".tag-colorPicker-wrapper");
    const svg = tagColorPicker_wrapper.find('.tagSvg');
    const colorType = $picker.data('color-type');
    const gradientID = svg.find('linearGradient').attr('id');
    const pickedColor = $picker.val() || "";
    const fillColor = pickedColor || url(`#${gradientID}`);
    svg.find('.svgBackground').attr("fill", fillColor);
    const colors = tagContainer.data('colors') || {};
    colors[colorType] = pickedColor;
    tagContainer.data('colors', colors);
  });

  // New Tag created 
  $(document).on('select2:select', '.tagselect', function (e) {
    if (!e.params.data.newTag) return;
    let tagfieldset = $(this).closest('.tagfields');
    tagfieldset.find('.tag-colorPicker-wrapper').removeClass('d-none');
  });

  // add tag button 
  $(document).on('click', '.addtagnew-btn', function () {
    const tagContainer = $(this).closest(".modal-tags-container");
    const tagSelectInput = tagContainer.find(".tagselect");
    const tagBadgeWrapper = tagContainer.find(".tagsbadge-wrapper");

    const colors = tagContainer.data('colors') || {};
    const tagValue = tagSelectInput.val()?.trim() || "";

    if (!tagValue) return;

    const optionSelected = tagSelectInput.find(`option[data-value="${tagValue}"]`);

    const bgColor = optionSelected?.data('bgColor') || colors.bg;
    const textColor = optionSelected?.data('textColor') || colors.text;

    const existingTags = tagBadgeWrapper.children(".badge").map((_, el) => $(el).data('value')).get();

    if (existingTags.length >= 20 || existingTags.includes(tagValue)) {
      resetState(tagContainer);
      return;
    };
    if (bgColor && textColor) {
      tagContainer.find('.tag-colorPicker-wrapper').addClass('d-none');
      const newTag = `
      <div class="badge position-relative" 
        data-value="${tagValue}" 
        style="background-color:${bgColor}; color:${textColor};">
        ${tagValue}
        <span class="position-absolute icon icon-remove-tag m-0 remove-tag"></span> 
      </div>`;

      tagBadgeWrapper.append(newTag); tagBadgeWrapper.find(".no-tag-span").hide();

      if (!optionSelected.length) {
        const newOption = `<option value="${tagValue}" data-value="${tagValue}" data-text-color="${textColor}" data-bg-color="${bgColor}"> ${tagValue} </option>`;
        // add custom attributes
        tagSelectInput.append(newOption);
      }
      const row = $('tr.rowSelect');
      const selectedRowTagWrapper = row.find('td .d-tag-wrapper');

      const span = document.createElement("span");
      span.className = "badge d-tag";
      span.style.backgroundColor = bgColor;
      span.style.color = textColor;
      span.innerText = tagValue;
      selectedRowTagWrapper.children().eq(-2).after(span);
      applyTagOverflow(true, row)
    }
    resetState(tagContainer);
  });

  // add tag to header when added using flyout/modal
  $(document).on('click', '.addHeaderTag-btn', function () {
    // get the tags parent from inside modal to update tags on both part
    const tagParent = $(this).closest('.modal');

    const tagContainer = tagParent.find('.modal-tags-container')
    const tagSelectInput = tagContainer.find(".tagselect");
    const tagBadgeWrapper = tagContainer.find(".tagsbadge-wrapper");

    const headerTagContainer = $('.header-tags-container').find('.modal-tags-container');
    const headerTagBadgeWrapper = headerTagContainer.find(".tagsbadge-wrapper");

    const colors = tagContainer.data('colors') || {};
    const tagValue = tagSelectInput.val()?.trim() || "";

    if (!tagValue) return;

    const optionSelected = tagSelectInput.find(`option[data-value="${tagValue}"]`);

    const bgColor = optionSelected?.data('bgColor') || colors.bg;
    const textColor = optionSelected?.data('textColor') || colors.text;

    const existingTags = tagBadgeWrapper.children(".badge").map((_, el) => $(el).data('value')).get();

    if (existingTags.length >= 20 || existingTags.includes(tagValue)) {
      resetState(tagContainer);
      return;
    };

    if (bgColor && textColor) {
      tagContainer.find('.tag-colorPicker-wrapper').addClass('d-none');
      const newTag = `
      <div class="badge position-relative" 
        data-value="${tagValue}" 
        style="background-color:${bgColor}; color:${textColor};">
        ${tagValue}
        <span class="position-absolute icon icon-remove-tag m-0 remove-tag"></span> 
      </div>`;

      tagBadgeWrapper.append(newTag);
      headerTagBadgeWrapper.append(newTag);

      if (!optionSelected.length) {
        const newOption = `<option value="${tagValue}" data-value="${tagValue}" data-text-color="${textColor}" data-bg-color="${bgColor}"> ${tagValue} </option>`;
        // add custom attributes
        tagSelectInput.append(newOption);
      }
    }
    resetState(tagContainer);


  });

  // remove tag functionality 
  $(document).on('click', ".remove-tag", function () {
    const tagContainer = $(this).closest(".modal-tags-container");
    const tagBadgeWrapper = tagContainer.find(".tagsbadge-wrapper");

    const badge = $(this).closest('.badge');
    const tagValue = badge.data('value');

    // rowSelect is used here if the flyout is open where tag adding functionality is there if remove-tag
    // it will be easier to remove from the row from where the flyout was open
    const rowSelect = $('tr.rowSelect');


    if (tagContainer.find('.header-tags-list').length) {
      $(`.header-tags-list .badge[data-value="${tagValue}"]`).remove();
    } else {
      // Otherwise remove only this instance
      badge.remove();

      //removing tag from row from which this document flyout is opened
      if (rowSelect.length) {
        const rowtagWrapper = rowSelect.find('.d-tag-wrapper');
        if (!rowtagWrapper.length) return;
        rowtagWrapper.find('.badge').filter(function () {
          return $(this).text().trim() === tagValue;
        }).remove();

        applyTagOverflow(true)
      }
    }


    if (!tagBadgeWrapper.children('.badge').length) {
      tagBadgeWrapper.find(".no-tag-span").show();
    }
  });
  //reset state 
  const resetState = (container) => {
    const selectInput = container.find(".tagselect");
    const svg = container.find(".tagSvg");
    const gradientID = svg.find('linearGradient').attr('id');
    selectInput.val(null).trigger('change.select2');
    container.find('.tag-colorPicker-wrapper').addClass('d-none');
    svg.find('.svgBackground').attr("fill", `url(#${gradientID})`);
    container.data('colors', {});
  }
})



$(document).on("shown.bs.collapse", ".add-tag-container", function () {
  const tagSelectElement = $(this).find('.tagselect');
  // Close the already opened select2 dropdown
  $('.select2-container--open').each(function () {
    const selectId = $(this).prev('select').attr('id');
    if (selectId) {
      $('#' + selectId).select2('close');
    }
  });

  if (!tagSelectElement.length || !tagSelectElement.data("select2")) return;

  tagSelectElement.one("select2:open", function () {
    const searchField = tagSelectElement
      .data("select2")
      .dropdown
      .$search.get(0);

    searchField?.focus();
  });

  tagSelectElement.select2('open');

})

// generate ai button click event to show ai summary on click

$(document).ready(function () {
  $('.generate-ai-btn').on('click', function () {
    const generateBtn = $(this);
    const aiSummaryContainer = generateBtn.closest('.ai-summary-container');
    const aiSummaryPlaceholder = aiSummaryContainer.find(".ai-summary-placeholder")
    const aiSummaryContent = aiSummaryContainer.find('.ai-summary-content');
    generateBtn.fadeOut(200)

    aiSummaryPlaceholder.removeClass("d-none").hide().fadeIn(10)

    setTimeout(() => {
      aiSummaryPlaceholder.fadeOut().addClass("d-none")
      aiSummaryContent.removeClass("d-none").hide().fadeIn(10)
      renderSummary(aiSummaryContent)
    }, 3000)

  })
})


// function typeText(element, text, speed = 30) {
//   words = text.split(" ")
//   let i = 0;
//   return new Promise(resolve => {
//     function typing() {
//       if (i < words.length) {
//         element.innerHTML += words[i] + (i === words.length - 1 ? "" : " ");
//         i++;
//         setTimeout(typing, speed);
//       } else {
//         resolve()
//         clearTimeout()
//       }
//     }

//     typing();
//   })
// }


async function renderSummary(container) {
  const ai_summary_data = [
    "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quae necessitatibus maiores obcaecati veritatis, exercitationem recusandae! Minus, repellat?",
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Undeatque quo voluptatibus odit amet, nam quis, dicta mollitia incidunt placeat",
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni facilis sit cupiditate hic nostrum delectus minima voluptatem elit",
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab velit est possimus beatae minima nostrum obcaecati placeat ex maiores assumenda?",
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero neque earum facilis beatae blanditiis unde culpa architecto quibusdam."
  ]

  for (let point of ai_summary_data) {
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.className = "text-muted";
    span.innerText = point;
    li.append(span);
    container.append(li);
  }
}

$(function () {
  const section = $('.entityTabsContent, .billingTabsContent');
  const navLink = $('.sidebar .nav-link.active');

  let isDark = null;

  if (!section.length) return;
  function updateNavColor() {
    const tabsTop = section[0].getBoundingClientRect().top;
    const navBottom = navLink[0].getBoundingClientRect().bottom;

    const shouldBeDark = tabsTop <= navBottom;

    if (shouldBeDark !== isDark) {
      isDark = shouldBeDark;
      navLink.toggleClass('dark', shouldBeDark);
    }
  }

  updateNavColor();
  $(window).on('scroll', updateNavColor)
})
