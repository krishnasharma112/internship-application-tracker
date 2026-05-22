const form = document.getElementById("applicationForm");
const companyInput = document.getElementById("company");
const roleInput = document.getElementById("role");
const dateInput = document.getElementById("date");
const statusInput = document.getElementById("status");
const notesInput = document.getElementById("notes");
const editIdInput = document.getElementById("editId");
const list = document.getElementById("applicationList");
const searchInput = document.getElementById("searchInput");
const filterStatus = document.getElementById("filterStatus");
const emptyMessage = document.getElementById("emptyMessage");
const submitBtn = document.getElementById("submitBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const formTitle = document.getElementById("formTitle");

const totalCount = document.getElementById("totalCount");
const appliedCount = document.getElementById("appliedCount");
const interviewCount = document.getElementById("interviewCount");
const selectedCount = document.getElementById("selectedCount");
const rejectedCount = document.getElementById("rejectedCount");

let applications = JSON.parse(localStorage.getItem("applications")) || [
    {
        id: 1,
        company: "QDegrees",
        role: "Web Developer Intern",
        date: "2026-05-20",
        status: "Applied",
        notes: "Prepare HTML, CSS, JS basics and self introduction."
    },
    {
        id: 2,
        company: "TechSoft Solutions",
        role: "Frontend Intern",
        date: "2026-05-22",
        status: "Interview",
        notes: "Revise DOM manipulation and project explanation."
    }
];

function saveApplications() {
    localStorage.setItem("applications", JSON.stringify(applications));
}

function renderApplications() {
    const searchValue = searchInput.value.toLowerCase();
    const filterValue = filterStatus.value;

    const filteredApplications = applications.filter((item) => {
        const matchesSearch =
            item.company.toLowerCase().includes(searchValue) ||
            item.role.toLowerCase().includes(searchValue);

        const matchesStatus =
            filterValue === "All" || item.status === filterValue;

        return matchesSearch && matchesStatus;
    });

    list.innerHTML = "";

    if (filteredApplications.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    filteredApplications.forEach((item) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${item.company}</td>
            <td>${item.role}</td>
            <td>${item.date}</td>
            <td><span class="badge ${item.status}">${item.status}</span></td>
            <td>${item.notes || "No notes"}</td>
            <td>
                <div class="action-btns">
                    <button class="btn edit-btn" onclick="editApplication(${item.id})">Edit</button>
                    <button class="btn delete-btn" onclick="deleteApplication(${item.id})">Delete</button>
                </div>
            </td>
        `;

        list.appendChild(row);
    });

    updateStats();
}

function updateStats() {
    totalCount.textContent = applications.length;
    appliedCount.textContent = applications.filter((item) => item.status === "Applied").length;
    interviewCount.textContent = applications.filter((item) => item.status === "Interview").length;
    selectedCount.textContent = applications.filter((item) => item.status === "Selected").length;
    rejectedCount.textContent = applications.filter((item) => item.status === "Rejected").length;
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const editId = editIdInput.value;

    const applicationData = {
        id: editId ? Number(editId) : Date.now(),
        company: companyInput.value.trim(),
        role: roleInput.value.trim(),
        date: dateInput.value,
        status: statusInput.value,
        notes: notesInput.value.trim()
    };

    if (editId) {
        applications = applications.map((item) => {
            if (item.id === Number(editId)) {
                return applicationData;
            }
            return item;
        });
        resetForm();
    } else {
        applications.push(applicationData);
        form.reset();
    }

    saveApplications();
    renderApplications();
});

function editApplication(id) {
    const application = applications.find((item) => item.id === id);

    if (!application) return;

    editIdInput.value = application.id;
    companyInput.value = application.company;
    roleInput.value = application.role;
    dateInput.value = application.date;
    statusInput.value = application.status;
    notesInput.value = application.notes;

    formTitle.textContent = "Edit Application";
    submitBtn.textContent = "Update Application";
    cancelEditBtn.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function deleteApplication(id) {
    const confirmDelete = confirm("Are you sure you want to delete this application?");

    if (confirmDelete) {
        applications = applications.filter((item) => item.id !== id);
        saveApplications();
        renderApplications();
    }
}

function resetForm() {
    form.reset();
    editIdInput.value = "";
    formTitle.textContent = "Add Application";
    submitBtn.textContent = "Add Application";
    cancelEditBtn.classList.add("hidden");
}

cancelEditBtn.addEventListener("click", resetForm);
searchInput.addEventListener("input", renderApplications);
filterStatus.addEventListener("change", renderApplications);

renderApplications();
