function addTask() {

    let subject = document.getElementById("subject").value;
    let task = document.getElementById("task").value;
    let startDate = document.getElementById("startDate").value;
    let endDate = document.getElementById("endDate").value;
    let priority = document.getElementById("priority").value;
    let reminderTime = document.getElementById("reminderTime").value;
    let reminderMsg = document.getElementById("reminderMsg").value;

    if (subject === "" || task === "") {
        alert("Please fill all required fields");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML =
        "<b>📘 Subject:</b> " + subject + "<br>" +
        "<b>📝 Task:</b> " + task + "<br>" +
        "<b>⭐ Priority:</b> " + priority + "<br>" +
        "<b>📅 Start Date:</b> " + startDate + "<br>" +
        "<b>🏁 End Date:</b> " + endDate + "<br>" +
        "<b>⏰ Reminder:</b> " +
        new Date(reminderTime).toLocaleString() + "<br>" +
        "<b>🔔 Message:</b> " + reminderMsg + "<br><br>" +
        "<button onclick='completeTask(this)'>✔ Complete</button> " +
        "<button onclick='deleteTask(this)'>Delete</button>"

    document.getElementById("taskList").appendChild(li);

localStorage.setItem(
    "tasks",
    document.getElementById("taskList").innerHTML
);

updateDashboard();

generateSuggestion(
    subject,
    priority,
    endDate
);

    document.getElementById("subject").value = "";
    document.getElementById("task").value = "";
    document.getElementById("startDate").value = "";
    document.getElementById("endDate").value = "";
    document.getElementById("priority").selectedIndex = 0;
    document.getElementById("reminderTime").value = "";
    document.getElementById("reminderMsg").value = "";
}
function completeTask(button) {

    let task = button.parentElement;

    task.classList.toggle("completed");

    updateDashboard();

    updateStreak();
    updateCalendar();
}
    
function deleteTask(button) {


    button.parentElement.remove();

    localStorage.setItem(
        "tasks",
        document.getElementById("taskList").innerHTML
    );

    updateDashboard();
    updateCalendar();
    updateSubjectAnalytics();
}

window.onload = function () {
    if (
    localStorage.getItem(
        "theme"
    ) === "dark"
) {

    document.body.classList.add(
        "dark-mode"
    );

    document.getElementById(
        "themeToggle"
    ).innerHTML =
        "☀ Light Mode";
}

    document.getElementById("taskList").innerHTML =
        localStorage.getItem("tasks") || "";

    updateDashboard();
    updateStreak();
    updateCalendar();
    updateSubjectAnalytics();
};

function updateDashboard() {

    let tasks =
        document.querySelectorAll("#taskList li");

    let total = tasks.length;

    let completed =
        document.querySelectorAll(
            "#taskList li.completed"
        ).length;

    let pending = total - completed;

    let percent =
        total === 0
            ? 0
            : Math.round((completed / total) * 100);

    document.getElementById("totalTasks")
        .innerText = total;

    document.getElementById("completedTasks")
        .innerText = completed;

    document.getElementById("pendingTasks")
        .innerText = pending;

    document.getElementById("progressPercent")
        .innerText = percent + "%";

    document.getElementById("progressBar")
        .style.width = percent + "%";
}
function updateStreak() {

    let today =
        new Date().toDateString();

    let lastDate =
        localStorage.getItem("lastStudyDate");

    let streak =
        parseInt(
            localStorage.getItem("studyStreak")
        ) || 0;

    if (lastDate !== today) {

        if (lastDate) {

            let yesterday =
                new Date();

            yesterday.setDate(
                yesterday.getDate() - 1
            );

            if (
                lastDate ===
                yesterday.toDateString()
            ) {
                streak++;
            } else {
                streak = 1;
            }

        } else {
            streak = 1;
        }

        localStorage.setItem(
            "studyStreak",
            streak
        );

        localStorage.setItem(
            "lastStudyDate",
            today
        );
    }

    document.getElementById(
        "streakCount"
    ).innerText = streak;
}
function updateCalendar() {

    let calendar =
        document.getElementById(
            "calendarView"
        );

    calendar.innerHTML = "";

    let tasks =
        document.querySelectorAll(
            "#taskList li"
        );

    tasks.forEach(task => {

        let text =
            task.innerText;

        let match =
            text.match(
                /Start Date:\s*(.*)/
            );

        if (match) {

            let date =
                match[1]
                    .split("\n")[0];

            let div =
                document.createElement(
                    "div"
                );

            div.className =
                "calendar-day";

            div.innerHTML =
                "<h3>📅 " +
                date +
                "</h3>" +
                "<div class='calendar-task'>" +
                text +
                "</div>";

            calendar.appendChild(div);
        }
    });
}
function toggleTheme() {

    document.body.classList.toggle(
        "dark-mode"
    );

    let button =
        document.getElementById(
            "themeToggle"
        );

    if (
        document.body.classList.contains(
            "dark-mode"
        )
    ) {
        button.innerHTML =
            "☀ Light Mode";

        localStorage.setItem(
            "theme",
            "dark"
        );

    } else {

        button.innerHTML =
            "🌙 Dark Mode";

        localStorage.setItem(
            "theme",
            "light"
        );
    }
}
function updateSubjectAnalytics() {

    let analytics =
        document.getElementById(
            "subjectAnalytics"
        );

    analytics.innerHTML = "";

    let subjects = {};

    let tasks =
        document.querySelectorAll(
            "#taskList li"
        );

    tasks.forEach(task => {

        let text =
            task.innerText;

        let match =
            text.match(
                /Subject:\s*(.*)/
            );

        if (match) {

            let subject =
                match[1]
                    .split("\n")[0]
                    .trim();

            if (
                subjects[subject]
            ) {
                subjects[subject]++;
            } else {
                subjects[subject] = 1;
            }
        }
    });

    for (
        let subject
        in subjects
    ) {

        let div =
            document.createElement(
                "div"
            );

        div.className =
            "analytics-card";

        div.innerHTML =
            "📘 <b>" +
            subject +
            "</b>: " +
            subjects[subject] +
            " task(s)";

        analytics.appendChild(
            div
        );
    }
}
function exportData() {

    let tasks =
        document.querySelectorAll(
            "#taskList li"
        );

    let csv =
        "Subject,Task,Priority,Start Date,End Date\n";

    tasks.forEach(task => {

        let text =
            task.innerText;

        let subject =
            (
                text.match(
                    /Subject:\s*(.*)/
                ) || []
            )[1] || "";

        let taskName =
            (
                text.match(
                    /Task:\s*(.*)/
                ) || []
            )[1] || "";

        let priority =
            (
                text.match(
                    /Priority:\s*(.*)/
                ) || []
            )[1] || "";

        let startDate =
            (
                text.match(
                    /Start Date:\s*(.*)/
                ) || []
            )[1] || "";

        let endDate =
            (
                text.match(
                    /End Date:\s*(.*)/
                ) || []
            )[1] || "";

        csv +=
            `"${subject}","${taskName}","${priority}","${startDate}","${endDate}"\n`;
    });

    let blob =
        new Blob(
            [csv],
            { type:
              "text/csv"
            }
        );

    let link =
        document.createElement(
            "a"
        );

    link.href =
        URL.createObjectURL(
            blob
        );

    link.download =
        "StudyPlannerData.csv";

    link.click();
}
function generateSuggestion(
    subject,
    priority,
    endDate
) {

    let suggestion = "";

    let today = new Date();

    let due = new Date(endDate);

    let daysLeft =
        Math.ceil(
            (due - today) /
            (1000 * 60 * 60 * 24)
        );

    if (priority === "High") {

        suggestion =
            "🔥 High priority! Study at least 2 hours daily.";

    } else if (priority === "Medium") {

        suggestion =
            "📚 Maintain steady progress every day.";

    } else {

        suggestion =
            "🌱 Low priority. Work on it when free.";
    }

    if (daysLeft <= 2) {

        suggestion +=
            " ⏰ Deadline is very near!";
    }

    if (
        subject.toLowerCase().includes("math")
    ) {

        suggestion +=
            " ➗ Practice problems regularly.";
    }

    if (
        subject.toLowerCase().includes("ai")
    ) {

        suggestion +=
            " 🤖 Revise concepts and code examples.";
    }

    document.getElementById(
        "aiSuggestion"
    ).innerText = suggestion;
}
let time = 25 * 60;
let timerInterval = null;

function updateTimerDisplay() {

    let minutes =
        Math.floor(time / 60);

    let seconds =
        time % 60;

    document.getElementById(
        "timer"
    ).innerText =
        String(minutes)
            .padStart(2, "0") +
        ":" +
        String(seconds)
            .padStart(2, "0");
}

function startTimer() {

    if (timerInterval) return;

    timerInterval =
        setInterval(function () {

            if (time > 0) {

                time--;

                updateTimerDisplay();

            } else {

                clearInterval(
                    timerInterval
                );

                timerInterval =
                    null;

                alert(
                    "🍅 Pomodoro complete! Time for a break."
                );
            }

        }, 1000);
}

function pauseTimer() {

    clearInterval(
        timerInterval
    );

    timerInterval = null;
}

function resetTimer() {

    pauseTimer();

    time = 25 * 60;

    updateTimerDisplay();
}

updateTimerDisplay();