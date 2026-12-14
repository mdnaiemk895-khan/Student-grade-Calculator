function calculateGrade() {

            // Variables
            let studentName = document.getElementById("studentName").value;
            let marks = Number(document.getElementById("studentMarks").value);

            let grade;
            let status;

            // Invalid Marks
            if (document.getElementById("studentMarks").value === "" || marks < 0 ||  marks > 100) {

                alert("Invalid Marks! Please enter marks between 0 and 100.");

                console.log("Invalid Result");

                return;
            }

            // Grade Calculation
            if (marks >= 80) {
                grade = "A+";
            }
            else if (marks >= 70) {
                grade = "A";
            }
            else if (marks >= 60) {
                grade = "A-";
            }
            else if (marks >= 50) {
                grade = "B";
            }
            else if (marks >= 40) {
                grade = "C";
            }
            else if (marks >= 33) {
                grade = "D";
            }
            else {
                grade = "F";
            }

            // Pass or Fail
            if (marks >= 33) {
                status = "Pass";
            }
            else {
                status = "Fail";
            }

            // Show Result
            document.getElementById("result").classList.remove("hidden");

            document.getElementById("resultName").innerText =
                "Student Name: " + studentName;

            document.getElementById("resultMarks").innerText =
                "Marks: " + marks;

            document.getElementById("resultGrade").innerText =
                "Grade: " + grade;

                 document.getElementById("resultStatus").innerText =
                "Status: " + status;

            // Console Output
            console.log("Student Name:", studentName);
            console.log("Marks:", marks);
            console.log("Grade:", grade);
            console.log("Status:", status);
        }

