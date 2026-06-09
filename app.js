const machines = [
  {
    id: "MC-001",
    name: "Hydraulic Press A",
    status: "Running",
    vibrationLevel: 2.4,
    temperature: 68,
    lastMaintenanceDate: "2026-05-20",
    riskLevel: "Low",
    assignedTechnician: "Somchai P.",
    area: "Line A",
    note: "Normal operating range in mock demo data."
  },
  {
    id: "MC-002",
    name: "Conveyor Motor B",
    status: "Warning",
    vibrationLevel: 5.7,
    temperature: 82,
    lastMaintenanceDate: "2026-04-28",
    riskLevel: "Medium",
    assignedTechnician: "Narin K.",
    area: "Line B",
    note: "Vibration trend is elevated in mock demo data."
  },
  {
    id: "MC-003",
    name: "Cooling Pump C",
    status: "Critical",
    vibrationLevel: 8.9,
    temperature: 96,
    lastMaintenanceDate: "2026-03-15",
    riskLevel: "High",
    assignedTechnician: "Anong S.",
    area: "Line C",
    note: "High temperature and vibration shown for training scenario."
  },
  {
    id: "MC-004",
    name: "Packaging Arm D",
    status: "Maintenance",
    vibrationLevel: 1.1,
    temperature: 42,
    lastMaintenanceDate: "2026-06-02",
    riskLevel: "Low",
    assignedTechnician: "Prasert T.",
    area: "Service Bay",
    note: "Scheduled maintenance example."
  },
  {
    id: "MC-005",
    name: "Mixer Unit E",
    status: "Running",
    vibrationLevel: 3.3,
    temperature: 71,
    lastMaintenanceDate: "2026-05-09",
    riskLevel: "Low",
    assignedTechnician: "Kanya R.",
    area: "Line A",
    note: "Stable mock readings."
  },
  {
    id: "MC-006",
    name: "Air Compressor F",
    status: "Warning",
    vibrationLevel: 6.2,
    temperature: 88,
    lastMaintenanceDate: "2026-04-12",
    riskLevel: "Medium",
    assignedTechnician: "Wiroj M.",
    area: "Utility Zone",
    note: "Review recommended in demo workflow."
  },
  {
    id: "MC-007",
    name: "CNC Cutter G",
    status: "Offline",
    vibrationLevel: 0,
    temperature: 30,
    lastMaintenanceDate: "2026-05-31",
    riskLevel: "Medium",
    assignedTechnician: "Malee C.",
    area: "Line C",
    note: "Offline state used for front-end prototype."
  },
  {
    id: "MC-008",
    name: "Inspection Scanner H",
    status: "Running",
    vibrationLevel: 1.8,
    temperature: 55,
    lastMaintenanceDate: "2026-05-25",
    riskLevel: "Low",
    assignedTechnician: "Suda L.",
    area: "Quality Check",
    note: "Healthy mock sensor values."
  },
  {
    id: "MC-009",
    name: "Boiler Feed Pump I",
    status: "Critical",
    vibrationLevel: 9.4,
    temperature: 101,
    lastMaintenanceDate: "2026-02-27",
    riskLevel: "High",
    assignedTechnician: "Chaiwat D.",
    area: "Utility Zone",
    note: "Critical risk example for demo prioritization."
  },
  {
    id: "MC-010",
    name: "Label Printer J",
    status: "Maintenance",
    vibrationLevel: 0.8,
    temperature: 39,
    lastMaintenanceDate: "2026-06-06",
    riskLevel: "Low",
    assignedTechnician: "Patchara V.",
    area: "Packing Line",
    note: "Planned service state."
  }
];

const statusOptions = ["Running", "Warning", "Critical", "Maintenance", "Offline"];
const riskOptions = ["Low", "Medium", "High"];

const elements = {
  totalMachines: document.getElementById("totalMachines"),
  runningMachines: document.getElementById("runningMachines"),
  warningMachines: document.getElementById("warningMachines"),
  criticalMachines: document.getElementById("criticalMachines"),
  maintenanceMachines: document.getElementById("maintenanceMachines"),
  searchInput: document.getElementById("searchInput"),
  statusFilter: document.getElementById("statusFilter"),
  riskFilter: document.getElementById("riskFilter"),
  resetFilters: document.getElementById("resetFilters"),
  machineTableBody: document.getElementById("machineTableBody"),
  emptyState: document.getElementById("emptyState"),
  detailName: document.getElementById("detailName"),
  detailId: document.getElementById("detailId"),
  detailStatus: document.getElementById("detailStatus"),
  detailRisk: document.getElementById("detailRisk"),
  detailVibration: document.getElementById("detailVibration"),
  detailTemperature: document.getElementById("detailTemperature"),
  detailMaintenance: document.getElementById("detailMaintenance"),
  detailTechnician: document.getElementById("detailTechnician"),
  detailArea: document.getElementById("detailArea"),
  detailNote: document.getElementById("detailNote")
};

let selectedMachineId = machines[0].id;

function countByStatus(status) {
  return machines.filter((machine) => machine.status === status).length;
}

function updateSummary() {
  elements.totalMachines.textContent = machines.length;
  elements.runningMachines.textContent = countByStatus("Running");
  elements.warningMachines.textContent = countByStatus("Warning");
  elements.criticalMachines.textContent = countByStatus("Critical");
  elements.maintenanceMachines.textContent = countByStatus("Maintenance");
}

function createOptions(selectElement, options) {
  options.forEach((option) => {
    const optionElement = document.createElement("option");
    optionElement.value = option;
    optionElement.textContent = option;
    selectElement.appendChild(optionElement);
  });
}

function getFilteredMachines() {
  const searchText = elements.searchInput.value.trim().toLowerCase();
  const status = elements.statusFilter.value;
  const risk = elements.riskFilter.value;

  return machines.filter((machine) => {
    const matchesSearch =
      machine.id.toLowerCase().includes(searchText) ||
      machine.name.toLowerCase().includes(searchText);
    const matchesStatus = status === "All" || machine.status === status;
    const matchesRisk = risk === "All" || machine.riskLevel === risk;

    return matchesSearch && matchesStatus && matchesRisk;
  });
}

function badgeClass(value) {
  return `badge badge-${value.toLowerCase()}`;
}

function renderTable() {
  const filteredMachines = getFilteredMachines();
  elements.machineTableBody.innerHTML = "";
  elements.emptyState.hidden = filteredMachines.length > 0;

  if (filteredMachines.length === 0) {
    renderEmptyDetails();
    return;
  }

  filteredMachines.forEach((machine) => {
    const row = document.createElement("tr");
    row.className = machine.id === selectedMachineId ? "selected" : "";
    row.tabIndex = 0;
    row.innerHTML = `
      <td>${machine.id}</td>
      <td>${machine.name}</td>
      <td><span class="${badgeClass(machine.status)}">${machine.status}</span></td>
      <td>${machine.vibrationLevel.toFixed(1)} mm/s</td>
      <td>${machine.temperature} deg C</td>
      <td><span class="${badgeClass(machine.riskLevel)}">${machine.riskLevel}</span></td>
      <td>${machine.assignedTechnician}</td>
    `;

    row.addEventListener("click", () => selectMachine(machine.id));
    row.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectMachine(machine.id);
      }
    });

    elements.machineTableBody.appendChild(row);
  });

  if (!filteredMachines.some((machine) => machine.id === selectedMachineId) && filteredMachines[0]) {
    selectedMachineId = filteredMachines[0].id;
    renderDetails();
    renderTable();
  }
}

function renderDetails() {
  const machine = machines.find((item) => item.id === selectedMachineId);

  if (!machine) {
    return;
  }

  elements.detailName.textContent = machine.name;
  elements.detailId.textContent = `${machine.id} - ${machine.area}`;
  elements.detailStatus.innerHTML = `<span class="${badgeClass(machine.status)}">${machine.status}</span>`;
  elements.detailRisk.innerHTML = `<span class="${badgeClass(machine.riskLevel)}">${machine.riskLevel}</span>`;
  elements.detailVibration.textContent = `${machine.vibrationLevel.toFixed(1)} mm/s`;
  elements.detailTemperature.textContent = `${machine.temperature} deg C`;
  elements.detailMaintenance.textContent = machine.lastMaintenanceDate;
  elements.detailTechnician.textContent = machine.assignedTechnician;
  elements.detailArea.textContent = machine.area;
  elements.detailNote.textContent = machine.note;
}

function renderEmptyDetails() {
  elements.detailName.textContent = "No machine selected";
  elements.detailId.textContent = "Adjust filters to show machine records.";
  elements.detailStatus.textContent = "-";
  elements.detailRisk.textContent = "-";
  elements.detailVibration.textContent = "-";
  elements.detailTemperature.textContent = "-";
  elements.detailMaintenance.textContent = "-";
  elements.detailTechnician.textContent = "-";
  elements.detailArea.textContent = "-";
  elements.detailNote.textContent = "Mock data for learning and demo only.";
}

function selectMachine(machineId) {
  selectedMachineId = machineId;
  renderDetails();
  renderTable();
}

function resetFilters() {
  elements.searchInput.value = "";
  elements.statusFilter.value = "All";
  elements.riskFilter.value = "All";
  renderTable();
}

function bindEvents() {
  elements.searchInput.addEventListener("input", renderTable);
  elements.statusFilter.addEventListener("change", renderTable);
  elements.riskFilter.addEventListener("change", renderTable);
  elements.resetFilters.addEventListener("click", resetFilters);
}

function initDashboard() {
  createOptions(elements.statusFilter, statusOptions);
  createOptions(elements.riskFilter, riskOptions);
  updateSummary();
  bindEvents();
  renderDetails();
  renderTable();
}

initDashboard();
