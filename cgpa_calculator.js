// ── Create floating particles ──
var particlesEl = document.getElementById("particles");
for (var p = 0; p < 30; p++) {
    var dot = document.createElement("div");
    dot.className = "particle";
    dot.style.left = (Math.random() * 100) + "%";
    dot.style.animationDuration = (6 + Math.random() * 10) + "s";
    dot.style.animationDelay = (Math.random() * 8) + "s";
    dot.style.width = (2 + Math.random() * 3) + "px";
    dot.style.height = dot.style.width;
    particlesEl.appendChild(dot);
}

// ── Global variables (no arrays) ──
var subjectCount = 0;
var currentSubject = 0;
var totalMarks = 0;
var validCount = 0;

// ──────────────────────────────────────────────
// PAGE 1 → PAGE 2: Validate student details
// ──────────────────────────────────────────────
function goToSubjects() {
    var name = document.getElementById("studentName").value;
    var cls = document.getElementById("studentClass").value;
    var section = document.getElementById("studentSection").value;

    // Check all fields are filled
    if (name === "" || cls === "" || section === "") {
        document.getElementById("msg1").textContent = "Please fill in all fields.";
        return;
    }

    document.getElementById("msg1").textContent = "";
    showPage("page2");
}

// ── Enter key on student details fields ──
document.getElementById("studentName").onkeydown = function(e) {
    if (e.key === "Enter") {
        document.getElementById("studentClass").focus();
    }
};
document.getElementById("studentClass").onkeydown = function(e) {
    if (e.key === "Enter") {
        document.getElementById("studentSection").focus();
    }
};
document.getElementById("studentSection").onkeydown = function(e) {
    if (e.key === "Enter") {
        goToSubjects();
    }
};

// ──────────────────────────────────────────────
// PAGE 2 → PAGE 3: Start entering marks
// ──────────────────────────────────────────────
function startMarks() {
    var numStr = document.getElementById("numSubjects").value;
    var num = Number(numStr);
    if (numStr === "" || num <= 0 || num !== Math.floor(num)) {
        document.getElementById("msg2").textContent = "Please enter a valid positive whole number.";
        return;
    }
    subjectCount = num;
    currentSubject = 1;
    totalMarks = 0;
    validCount = 0;
    document.getElementById("msg2").textContent = "";
    updateSubjectUI();
    showPage("page3");
    document.getElementById("markInput").focus();
}

// ── Enter key on number of subjects ──
document.getElementById("numSubjects").onkeydown = function(e) {
    if (e.key === "Enter") startMarks();
};

// ──────────────────────────────────────────────
// Update the subject label & progress bar
// ──────────────────────────────────────────────
function updateSubjectUI() {
    document.getElementById("subjectCounter").textContent = "Subject " + currentSubject + " of " + subjectCount;
    document.getElementById("subjectTitle").textContent = "📝 Subject " + currentSubject;
    var percent = ((currentSubject - 1) / subjectCount) * 100;
    document.getElementById("progressBar").style.width = percent + "%";
}

// ── Enter key on mark input ──
document.getElementById("markInput").onkeydown = function(e) {
    if (e.key === "Enter") submitMark();
};

// ──────────────────────────────────────────────
// Process one mark entry
// ──────────────────────────────────────────────
function submitMark() {
    var markStr = document.getElementById("markInput").value;
    if (markStr === "") {
        document.getElementById("msg3").textContent = "Please enter a mark before pressing Enter.";
        return;
    }
    var marks = parseInt(markStr);

    // If not a number, skip
    if (isNaN(marks)) {
        document.getElementById("msg3").textContent = "Invalid input. Skipping.";
        moveToNext();
        return;
    }

    // If marks > 100 → break logic: stop and go to results
    if (marks > 100) {
        document.getElementById("msg3").textContent = "";
        showResults(true);
        return;
    }

    // If marks == 0 → continue logic: skip this subject
    if (marks === 0) {
        document.getElementById("msg3").textContent = "Marks is 0 — skipping.";
        document.getElementById("msg3").className = "message warning";
        moveToNext();
        return;
    }

    // If marks < 0, skip
    if (marks < 0) {
        document.getElementById("msg3").textContent = "Negative — skipping.";
        document.getElementById("msg3").className = "message warning";
        moveToNext();
        return;
    }

    // Valid mark — add to total
    totalMarks = totalMarks + marks;
    validCount = validCount + 1;
    document.getElementById("msg3").textContent = "";
    document.getElementById("msg3").className = "message";
    moveToNext();
}

// ──────────────────────────────────────────────
// Advance to next subject or finish
// ──────────────────────────────────────────────
function moveToNext() {
    currentSubject = currentSubject + 1;
    if (currentSubject > subjectCount) {
        showResults(false);
    } else {
        updateSubjectUI();
        document.getElementById("markInput").value = "";
        document.getElementById("markInput").focus();
    }
}

// ──────────────────────────────────────────────
// Calculate & display results (PAGE 4)
// ──────────────────────────────────────────────
function showResults(wasStopped) {
    document.getElementById("progressBar").style.width = "100%";

    // Show student info on results page
    var sName = document.getElementById("studentName").value;
    var sClass = document.getElementById("studentClass").value;
    var sSection = document.getElementById("studentSection").value;
    document.getElementById("displayName").textContent = sName;
    document.getElementById("displayClassSection").textContent = "Class " + sClass + " | Section " + sSection;

    // Handle no valid marks
    if (validCount === 0) {
        document.getElementById("totalMarks").textContent = "0";
        document.getElementById("cgpaValue").textContent = "0";
        document.getElementById("gradeValue").textContent = "N/A";
        document.getElementById("resultSubtitle").textContent =
            wasStopped ? "Marks exceeded 100. No valid marks processed."
                       : "No valid marks entered.";
        showPage("page4");
        return;
    }

    // Calculate CGPA
    var cgpa = totalMarks / validCount / 10;
    cgpa = Math.round(cgpa * 100) / 100;

    // Grade using switch
    var grade = "";
    switch (true) {
        case (cgpa >= 9): grade = "A"; break;
        case (cgpa >= 7): grade = "B"; break;
        case (cgpa >= 5): grade = "C"; break;
        default: grade = "F"; break;
    }

    // Display results
    document.getElementById("totalMarks").textContent = totalMarks;
    document.getElementById("cgpaValue").textContent = cgpa;
    document.getElementById("gradeValue").textContent = grade;
    document.getElementById("resultSubtitle").textContent =
        wasStopped ? "Stopped early (mark > 100). Based on " + validCount + " subject(s)."
                   : "Based on " + validCount + " valid subject(s)";
    showPage("page4");
}

// ──────────────────────────────────────────────
// Page switcher (no arrays used — 4 pages)
// ──────────────────────────────────────────────
function showPage(pageId) {
    var ids = "page1,page2,page3,page4";
    var id = "";
    for (var i = 0; i < ids.length; i++) {
        var ch = ids.charAt(i);
        if (ch === ",") {
            document.getElementById(id).className = "page";
            id = "";
        } else {
            id = id + ch;
        }
    }
    document.getElementById(id).className = "page";
    document.getElementById(pageId).className = "page active";
}

// ──────────────────────────────────────────────
// Reset everything to start over
// ──────────────────────────────────────────────
function resetCalculator() {
    subjectCount = 0;
    currentSubject = 0;
    totalMarks = 0;
    validCount = 0;
    document.getElementById("studentName").value = "";
    document.getElementById("studentClass").value = "";
    document.getElementById("studentSection").value = "";
    document.getElementById("numSubjects").value = "";
    document.getElementById("markInput").value = "";
    document.getElementById("msg1").textContent = "";
    document.getElementById("msg2").textContent = "";
    document.getElementById("msg3").textContent = "";
    document.getElementById("msg3").className = "message";
    document.getElementById("progressBar").style.width = "0%";
    showPage("page1");
}
