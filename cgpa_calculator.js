// ── Main calculation logic (beginner-friendly, no arrays/objects) ──

// Using only: variables, for-loop, if/else, switch, operators, type conversion

function calculateCGPA() {
    // Read and convert the number of subjects
    var numStr = document.getElementById("numSubjects").value;
    var numSubjects = Number(numStr);

    // Basic validation
    if (numSubjects <= 0 || numSubjects !== Math.floor(numSubjects) || numStr === "") {
        document.getElementById("message").textContent = "Please enter a valid positive whole number.";
        document.getElementById("result-section").className = "";
        return;
    }

    document.getElementById("message").textContent = "";

    var totalMarks = 0;     // sum of valid marks
    var validCount = 0;     // number of valid subjects counted
    var stopped = false;    // flag if loop was broken early

    // Loop through each subject and ask for marks using prompt()
    for (var i = 1; i <= numSubjects; i++) {
        var input = prompt("Enter marks for Subject " + i + " (0–100):");

        // If user clicks Cancel, treat as stopping
        if (input === null) {
            stopped = true;
            break;
        }

        var marks = parseInt(input);

        // If marks is not a number, skip
        if (isNaN(marks)) {
            continue;
        }

        // If marks == 0, skip this subject using continue
        if (marks === 0) {
            continue;
        }

        // If marks > 100, stop the loop using break
        if (marks > 100) {
            stopped = true;
            break;
        }

        // If marks is negative, skip
        if (marks < 0) {
            continue;
        }

        // Add valid marks to total
        totalMarks = totalMarks + marks;
        validCount = validCount + 1;
    }

    // Check if we have any valid results
    if (validCount === 0) {
        document.getElementById("message").textContent =
            stopped ? "Entry was stopped. No valid marks recorded."
                    : "No valid marks were entered.";
        document.getElementById("result-section").className = "";
        return;
    }

    // Calculate CGPA
    var cgpa = totalMarks / validCount / 10;

    // Round CGPA to 2 decimal places
    cgpa = Math.round(cgpa * 100) / 100;

    // Determine Grade using switch
    var grade = "";
    var rounded = Math.floor(cgpa); // use integer part for switch ranges

    switch (true) {
        case (cgpa >= 9):
            grade = "A";
            break;
        case (cgpa >= 7):
            grade = "B";
            break;
        case (cgpa >= 5):
            grade = "C";
            break;
        default:
            grade = "F";
            break;
    }

    // Display results on the webpage
    document.getElementById("totalMarks").textContent = totalMarks;
    document.getElementById("cgpaValue").textContent = cgpa;
    document.getElementById("gradeValue").textContent = grade;

    // Show the result section with animation
    document.getElementById("result-section").className = "show";

    // Show info if loop was stopped early
    if (stopped) {
        document.getElementById("message").textContent =
            "Note: Entry stopped early. Results are based on " + validCount + " subject(s).";
    }
}
