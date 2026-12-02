async function loadAdminDashboard() {
    const { count, error } = await sb.from("profiles").select("id", { count: "exact", head: true });
    if (error) return;
    const card = [...document.querySelectorAll(".card")].find(item => item.querySelector("h3")?.textContent === "Total Users");
    if (card) card.querySelector("strong").textContent = fmtNumber(count);
}
function loadCatalogPage() {
    const list = document.querySelector(".admin-catalog-list");
    if (!list || list.children.length > 0) return;
    const defaults = [
        { id: "cat-1", title: "Web Engineering", dept: "Dept. of CSE", term: "2nd Semester 2026" },
        { id: "cat-2", title: "Database Management", dept: "Dept. of CSE", term: "2nd Semester 2026" },
        { id: "cat-3", title: "Computer Networks II", dept: "Dept. of CSE", term: "2nd Semester 2026" }
    ];
    list.innerHTML = defaults.map(c => `
        <div class="list-row-wrapper">
            <button class="list-row-main" data-action="editCatalogCourse" data-course-id="${c.id}" data-title="${escapeHtml(c.title)}" data-dept="${escapeHtml(c.dept)}" data-term="${escapeHtml(c.term)}">
                <div class="title">${escapeHtml(c.title)}</div>
                <div class="meta">${escapeHtml(c.dept)} • ${escapeHtml(c.term)}</div>
            </button>
        </div>
    `).join("");
}

function openCatalogForm(mode, id = "", title = "", dept = "", term = "") {
    const form = document.querySelector(".catalog-form");
    if (!form) return;
    form.dataset.editingCatalogId = id;
    form.querySelector(".catalog-form-title").textContent = mode === "add" ? "Add Course" : "Edit Course";
    document.getElementById("catalogCourseTitle").value = title;
    document.getElementById("catalogCourseDept").value = dept;
    document.getElementById("catalogCourseTerm").value = term;
    form.classList.remove("hidden");
}

function editCatalogCourse(element) {
    openCatalogForm(
        "edit",
        element.dataset.courseId || "",
        element.dataset.title || "",
        element.dataset.dept || "",
        element.dataset.term || ""
    );
}

function saveCatalogCourse() {
    const form = document.querySelector(".catalog-form");
    const list = document.querySelector(".admin-catalog-list");
    if (!form || !list) return;
    const title = document.getElementById("catalogCourseTitle").value.trim();
    const dept = document.getElementById("catalogCourseDept").value.trim() || "General";
    const term = document.getElementById("catalogCourseTerm").value.trim() || "2nd Semester 2026";
    if (!title) return showToast("Course title is required.", "error");

    const editingId = form.dataset.editingCatalogId;
    if (editingId) {
        const btn = list.querySelector(`[data-course-id="${editingId}"]`);
        if (btn) {
            btn.dataset.title = title;
            btn.dataset.dept = dept;
            btn.dataset.term = term;
            btn.querySelector(".title").textContent = title;
            btn.querySelector(".meta").textContent = `${dept} • ${term}`;
        }
        showToast("Catalog course updated.", "success");
    } else {
        const newId = `cat-${Date.now()}`;
        const wrapper = document.createElement("div");
        wrapper.className = "list-row-wrapper";
        wrapper.innerHTML = `
            <button class="list-row-main" data-action="editCatalogCourse" data-course-id="${newId}">
                <div class="title">${escapeHtml(title)}</div>
                <div class="meta">${escapeHtml(dept)} • ${escapeHtml(term)}</div>
            </button>
        `;
        const btn = wrapper.querySelector("button");
        btn.dataset.title = title;
        btn.dataset.dept = dept;
        btn.dataset.term = term;
        list.appendChild(wrapper);
        showToast("Catalog course added.", "success");
    }
    form.classList.add("hidden");
}

registerActions({
    filterUsers: renderManagedUsers,
    bulkUserAction: changeSelectedUserStatus,
    resetUserMfa: resetManagedUserMfa,
    resolveReport: item => moderateReport(item, false),
    removeListing: item => moderateReport(item, true),
    newCatalogCourse: () => openCatalogForm("add"),
    editCatalogCourse,
    saveCatalogCourse
});
registerPages({ dashboard: loadAdminDashboard, users: loadManagedUsers, catalog: loadCatalogPage, moderation: loadModerationQueue, settings: loadSettingsPage });
bootPortal("admin", () => showPage("dashboard"));
