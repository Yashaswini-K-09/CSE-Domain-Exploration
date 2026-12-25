const exploreButton = document.getElementById("exploreBtn");
const contactButton = document.getElementById("Contactus");
const loginButton = document.getElementById("log");
const clearButton = document.getElementById("clr");
const message = document.getElementById("message");

exploreButton.addEventListener("click", function() {

    message.innerText = "Welcome! Explore the latest placement opportunities..";

});

contactButton.addEventListener("click", function() {

    message.innerText = "Contact the placement department for assistance.";

});
let collegeName = "National Institute of Engineering";
let totalStudents = 500;
let placementPortal = true;
console.log(collegeName);
console.log("Total Students: " + totalStudents);
console.log("Placement Portal Available: " + placementPortal);
loginButton.addEventListener("click", function() {

    message.innerText = "Please log in to access your placement profile.";  
});
const jobs = [
    "Google - Software Engineer",
    "Microsoft - Web Developer",
    "Infosys - System Engineer",
    "Amazon – Data Analyst",
    "TCS – Java Developer"
];

const showJobs = document.getElementById("showJobs");
const jobList = document.getElementById("jobList");

showJobs.addEventListener("click", function() {

    jobList.innerHTML = "";

    for (let i = 0; i < jobs.length; i++) {

        let card = document.createElement("div");

        card.className = "job";

        card.innerText = jobs[i];

        jobList.appendChild(card);

    }

});
clearButton.addEventListener("click", function() {
    jobList.innerHTML = "";
});
const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("studentName").value;
    const usn = document.getElementById("usn").value;
    const email = document.getElementById("email").value;
    const department = document.getElementById("department").value;
    const phone = document.getElementById("phone").value;

    const formMessage = document.getElementById("formMessage");

    if (name === "" || usn === "" || email === "" ||
        department === "" || phone === "") {

        formMessage.innerText = "Please fill all the fields.";

    } else {

        fetch("http://localhost:8080/api/register", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name,
                usn: usn,
                email: email,
                department: department,
                phone: phone
            })

        })
        .then(async response => {
    const data = await response.text();

    if (!response.ok) {
        throw new Error(data);
    }

    return data;
})
.then(data => {
    formMessage.innerText = data;
})
.catch(error => {
    formMessage.innerText = error.message;
});

    } // closes else

}); 
const viewStudentsButton =
    document.getElementById("viewStudents");

const studentList =
    document.getElementById("studentList");


viewStudentsButton.addEventListener("click", function() {

    fetch("http://localhost:8080/api/students")

    .then(response => {

        if (!response.ok) {
            throw new Error("Unable to fetch students");
        }

        return response.json();

    })

    .then(students => {

        studentList.innerHTML = "";

        if (students.length === 0) {
            studentList.innerText = "No students registered.";
            return;
        }

        students.forEach(student => {

            const card = document.createElement("div");

            card.className = "student-card";

            const heading = document.createElement("h3");
            heading.innerText = student.name;

            const details = document.createElement("p");
            details.innerText =
                "USN: " + student.usn +
                "\nEmail: " + student.email +
                "\nDepartment: " + student.department +
                "\nPhone: " + student.phone;

            card.appendChild(heading);
            card.appendChild(details);

            studentList.appendChild(card);

        });

    })

    .catch(error => {

        studentList.innerText =
            "Unable to load students.";

        console.error(error);

    });

});// closes event listener
const updateButton =
    document.getElementById("updateButton");

updateButton.addEventListener("click", function() {

    const usn =
        document.getElementById("updateUSN").value.trim();

    const name =
        document.getElementById("updateName").value.trim();

    const email =
        document.getElementById("updateEmail").value.trim();

    const department =
        document.getElementById("updateDepartment").value.trim();

    const phone =
        document.getElementById("updatePhone").value.trim();

    const updateMessage =
        document.getElementById("updateMessage");

    if (!usn || !name || !email || !department || !phone) {

        updateMessage.innerText =
            "Please fill all fields.";

        return;
    }

    fetch("http://localhost:8080/api/students/" +
        encodeURIComponent(usn), {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name: name,
            usn: usn,
            email: email,
            department: department,
            phone: phone
        })

    })

    .then(response => {

        if (response.status === 404) {
            throw new Error("Student not found.");
        }

        if (!response.ok) {
            throw new Error("Update failed.");
        }

        return response.text();

    })

    .then(data => {

        updateMessage.innerText = data;

    })

    .catch(error => {

        updateMessage.innerText = error.message;

    });

});
const deleteButton =
    document.getElementById("deleteButton");

deleteButton.addEventListener("click", function() {

    const usn =
        document.getElementById("deleteUSN").value.trim();

    const deleteMessage =
        document.getElementById("deleteMessage");

    if (usn === "") {

        deleteMessage.innerText = "Please enter a USN.";
        return;

    }

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) {
        return;
    }

    fetch(
        "http://localhost:8080/api/students/" +
        encodeURIComponent(usn),
        {
            method: "DELETE"
        }
    )

    .then(response => {

        if (response.status === 404) {
            throw new Error("Student not found.");
        }

        if (!response.ok) {
            throw new Error("Unable to delete student.");
        }

        return response.text();

    })

    .then(data => {

        deleteMessage.innerText = data;

    })

    .catch(error => {

        deleteMessage.innerText = error.message;

    });

});
// ADD JOB

const addJobButton =
    document.getElementById("addJobButton");

addJobButton.addEventListener("click", function() {

    const job = {
        company: document.getElementById("company").value.trim(),
        jobRole: document.getElementById("jobRole").value.trim(),
        location: document.getElementById("jobLocation").value.trim(),
        eligibility: document.getElementById("eligibility").value.trim(),
        description: document.getElementById("jobDescription").value.trim()
    };

    const jobMessage =
        document.getElementById("jobMessage");

    if (Object.values(job).some(value => value === "")) {
        jobMessage.innerText = "Please fill all job fields.";
        return;
    }

    fetch("http://localhost:8080/api/jobs", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(job)

    })

    .then(response => {

        if (!response.ok) {
            throw new Error("Unable to add job.");
        }

        return response.json();

    })

    .then(data => {

        jobMessage.innerText =
            "Job added successfully!";

        document.getElementById("company").value = "";
        document.getElementById("jobRole").value = "";
        document.getElementById("jobLocation").value = "";
        document.getElementById("eligibility").value = "";
        document.getElementById("jobDescription").value = "";

    })

    .catch(error => {

        jobMessage.innerText = error.message;

    });

});


// VIEW ALL JOBS

const loadJobsButton =
    document.getElementById("loadJobsButton");

loadJobsButton.addEventListener("click", function() {

    const jobList =
        document.getElementById("jobList");

    fetch("http://localhost:8080/api/jobs")

    .then(response => {

        if (!response.ok) {
            throw new Error("Unable to load jobs.");
        }

        return response.json();

    })

    .then(jobs => {

        jobList.innerHTML = "";

        if (jobs.length === 0) {
            jobList.innerText = "No jobs available.";
            return;
        }

        jobs.forEach(job => {

            const card = document.createElement("div");
            card.className = "job-card";

            const heading = document.createElement("h3");
            heading.innerText = job.company;

            const details = document.createElement("p");

            details.innerText =
                "Role: " + job.jobRole +
                "\nLocation: " + job.location +
                "\nEligibility: " + job.eligibility +
                "\nDescription: " + job.description;

            card.appendChild(heading);
            card.appendChild(details);

            jobList.appendChild(card);

        });

    })

    .catch(error => {

        jobList.innerText = error.message;

    });

});
// APPLY FOR JOB

document.getElementById("applyButton")
.addEventListener("click", function() {

    const studentUsn =
        document.getElementById("applicationUSN")
        .value.trim();

    const jobId = Number(
        document.getElementById("applicationJobId").value
    );

    const message =
        document.getElementById("applicationMessage");

    if (!studentUsn || !Number.isInteger(jobId) || jobId <= 0) {
        message.innerText = "Enter a valid USN and Job ID.";
        return;
    }

    fetch("http://localhost:8080/api/applications", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            studentUsn: studentUsn,
            jobId: jobId
        })

    })

    .then(async response => {

        const data = await response.text();

        if (!response.ok) {
            throw new Error(data);
        }

        return data;

    })

    .then(data => {
        message.innerText = data;
    })

    .catch(error => {
        message.innerText = error.message;
    });

});


// TRACK APPLICATIONS

document.getElementById("trackButton")
.addEventListener("click", function() {

    const usn =
        document.getElementById("trackingUSN")
        .value.trim();

    const applicationList =
        document.getElementById("applicationList");

    if (!usn) {
        applicationList.innerText = "Enter your USN.";
        return;
    }

    fetch(
        "http://localhost:8080/api/applications/student/" +
        encodeURIComponent(usn)
    )

    .then(response => {

        if (!response.ok) {
            throw new Error("Unable to load applications.");
        }

        return response.json();

    })

    .then(applications => {

        applicationList.innerHTML = "";

        if (applications.length === 0) {
            applicationList.innerText =
                "No applications found.";
            return;
        }

        applications.forEach(application => {

            const card = document.createElement("div");

            card.className = "application-card";

            const heading = document.createElement("h3");

            heading.innerText =
                "Application #" + application.id;

            const details = document.createElement("p");

            details.innerText =
                "Job ID: " + application.jobId +
                "\nStatus: " + application.status +
                "\nApplied At: " + application.appliedAt;

            card.appendChild(heading);
            card.appendChild(details);

            applicationList.appendChild(card);

        });

    })

    .catch(error => {
        applicationList.innerText = error.message;
    });

});
document.getElementById("adminLoadButton")
.addEventListener("click", function() {

    const container =
        document.getElementById("adminApplicationList");

    fetch("http://localhost:8080/api/applications")

    .then(response => {
        if (!response.ok) {
            throw new Error("Unable to load applications.");
        }

        return response.json();
    })

    .then(applications => {

        container.innerHTML = "";

        applications.forEach(application => {

            const card = document.createElement("div");
            card.className = "application-card";

            const heading = document.createElement("h3");

            heading.innerText =
                "Application #" + application.id;

            const details = document.createElement("p");

            details.innerText =
                "Student USN: " + application.studentUsn +
                "\nJob ID: " + application.jobId +
                "\nCurrent Status: " + application.status;

            const statusSelect =
                document.createElement("select");

            ["APPLIED", "SHORTLISTED", "REJECTED", "SELECTED"]
            .forEach(status => {

                const option = document.createElement("option");

                option.value = status;
                option.textContent = status;

                statusSelect.appendChild(option);

            });

            statusSelect.value = application.status;

            const updateButton =
                document.createElement("button");

            updateButton.innerText = "Update Status";

            updateButton.addEventListener("click", async () => {

                try {

                    const response = await fetch(
                        "http://localhost:8080/api/applications/" +
                        application.id + "/status",
                        {
                            method: "PUT",
                            headers: {
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify({
                                status: statusSelect.value
                            })
                        }
                    );

                    if (!response.ok) {
                        throw new Error("Status update failed.");
                    }

                    details.innerText =
                        "Student USN: " + application.studentUsn +
                        "\nJob ID: " + application.jobId +
                        "\nCurrent Status: " + statusSelect.value;

                    alert("Status updated successfully!");

                } catch (error) {

                    alert(error.message);

                }

            });

            card.appendChild(heading);
            card.appendChild(details);
            card.appendChild(statusSelect);
            card.appendChild(updateButton);

            container.appendChild(card);

        });

    })

    .catch(error => {
        container.innerText = error.message;
    });

});

// SEARCH STUDENT BY USN

const searchButton = document.getElementById("searchButton");

searchButton.addEventListener("click", function () {

    const usn = document.getElementById("searchUSN").value.trim();
    const searchResult = document.getElementById("searchResult");

    if (usn === "") {
        searchResult.innerText = "Please enter a USN.";
        return;
    }

    fetch("http://localhost:8080/api/students/" + encodeURIComponent(usn))

        .then(response => {

            if (response.status === 404) {
                throw new Error("Student not found.");
            }

            if (!response.ok) {
                throw new Error("Something went wrong.");
            }

            return response.json();
        })

        .then(student => {

            searchResult.innerHTML = "";

            const card = document.createElement("div");
            card.className = "student-card";

            const heading = document.createElement("h3");
            heading.innerText = "Student Found!";

            const details = document.createElement("p");

            details.innerText =
                "Name: " + student.name +
                "\nUSN: " + student.usn +
                "\nEmail: " + student.email +
                "\nDepartment: " + student.department +
                "\nPhone: " + student.phone;

            card.appendChild(heading);
            card.appendChild(details);

            searchResult.appendChild(card);
        })

        .catch(error => {
            searchResult.innerText = error.message;
        });

});
