function openCourseForm(mode, courseId = "", title = "", term = "", description = "") {
    const form = document.querySelector(".course-builder-form");
    if (!form) return;
    form.dataset.editingCourseId = courseId;
    form.querySelector(".course-form-title").textContent = mode === "add" ? "Add Course" : "Edit Course";
    document.getElementById("courseTitle").value = title;
    document.getElementById("courseTerm").value = term;
    document.getElementById("courseDescription").value = description;
    form.classList.remove("hidden");
}

function editTeacherCourse(element) {
    const id = element.dataset.courseId || "";
    const title = element.querySelector(".title")?.textContent.trim() || "";
    const meta = element.querySelector(".meta")?.textContent.trim() || "";
    const term = meta.split("•")[0].trim();
    const description = element.dataset.description || "";
    openCourseForm("edit", id, title, term, description);
}

function saveTeacherCourse() {
    const form = document.querySelector(".course-builder-form");
    const list = document.querySelector(".teacher-course-list");
    if (!form || !list) return;
    const title = document.getElementById("courseTitle").value.trim();
    const term = document.getElementById("courseTerm").value.trim() || "2nd Semester 2026";
    const description = document.getElementById("courseDescription").value.trim();
    if (!title) return showToast("Course title is required.", "error");

    const editingId = form.dataset.editingCourseId;
    if (editingId) {
        const btn = list.querySelector(`[data-course-id="${editingId}"]`);
        if (btn) {
            btn.querySelector(".title").textContent = title;
            const oldMeta = btn.querySelector(".meta").textContent;
            const suffix = oldMeta.includes("•") ? ` • ${oldMeta.split("•")[1].trim()}` : " • 0 students";
            btn.querySelector(".meta").textContent = `${term}${suffix}`;
            btn.dataset.description = description;
        }
        showToast("Course updated.", "success");
    } else {
        const newId = `course-${Date.now()}`;
        const wrapper = document.createElement("div");
        wrapper.className = "list-row-wrapper";
        wrapper.innerHTML = `
            <button class="list-row-main" data-action="editCourse" data-course-id="${newId}">
                <div class="title">${escapeHtml(title)}</div>
                <div class="meta">${escapeHtml(term)} • 0 students</div>
            </button>
            <svg class="icon" aria-hidden="true"><use href="#icon-edit"></use></svg>
        `;
        wrapper.querySelector("button").dataset.description = description;
        list.appendChild(wrapper);
        showToast("Course added.", "success");
    }
    form.classList.add("hidden");
}

registerActions({
    openGrading: element => openGrading(element.dataset.submissionId),
    reloadGrading: loadGradingQueue,
    switchToGradingPage: () => showPage("grading"),
    backToGrading: () => showPage("grading"),
    sendAnnouncement: sendTeacherAnnouncement,
    bulkReturn: () => showToast("Open each submission to review and release its grade."),
    newCourse: () => openCourseForm("add"),
    editCourse: editTeacherCourse,
    saveCourse: saveTeacherCourse,
    cancelCourse: () => document.querySelector(".course-builder-form")?.classList.add("hidden")
});

registerPages({
    dashboard: loadTeacherDashboard,
    grading: loadGradingQueue,
    announcements: loadTeacherAnnouncementForm,
    settings: loadSettingsPage
});

bootPortal("teacher", () => showPage("dashboard"));
