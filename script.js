
// Display Current Date

const dateElement = document.getElementById("currentDate");
const today = new Date();

dateElement.textContent = today.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
});


// Sports Exercise Routines

const routines = {
    "Cricket": {
        warmup: ["Jogging - 5 minutes", "Arm rotations - 2 minutes", "Shoulder stretches - 3 minutes"],
        main: ["Batting practice - 20 minutes", "Bowling practice - 15 minutes", "Fielding drills - 15 minutes"],
        cooldown: ["Walking - 5 minutes", "Leg stretches - 3 minutes"]
    },

    "Football": {
        warmup: ["Light jogging - 5 minutes", "High knees - 2 minutes", "Leg swings - 3 minutes"],
        main: ["Dribbling practice - 15 minutes", "Passing drills - 15 minutes", "Shooting practice - 15 minutes"],
        cooldown: ["Walking - 5 minutes", "Hamstring stretches - 3 minutes"]
    },

    "Badminton": {
        warmup: ["Jumping jacks - 3 minutes", "Arm circles - 2 minutes", "Light jogging - 5 minutes"],
        main: ["Footwork drills - 10 minutes", "Smash practice - 15 minutes", "Rally practice - 15 minutes"],
        cooldown: ["Walking - 5 minutes", "Shoulder stretches - 3 minutes"]
    },

    "Basketball": {
        warmup: ["Jogging - 5 minutes", "Dynamic stretches - 5 minutes"],
        main: ["Dribbling - 15 minutes", "Shooting practice - 15 minutes", "Passing drills - 10 minutes"],
        cooldown: ["Walking - 5 minutes", "Leg stretches - 3 minutes"]
    },

    "Volleyball": {
        warmup: ["Light jogging - 5 minutes", "Arm swings - 3 minutes"],
        main: ["Serving practice - 15 minutes", "Setting drills - 10 minutes", "Spiking practice - 15 minutes"],
        cooldown: ["Walking - 5 minutes", "Arm stretches - 3 minutes"]
    },

    "Swimming": {
        warmup: ["Arm circles - 3 minutes", "Shoulder stretches - 3 minutes"],
        main: ["Freestyle swimming - 10 minutes", "Backstroke practice - 10 minutes", "Swimming laps - 10 minutes"],
        cooldown: ["Slow swimming - 5 minutes", "Gentle stretches - 3 minutes"]
    },

    "Athletics": {
        warmup: ["Light jogging - 5 minutes", "Leg swings - 3 minutes"],
        main: ["Sprint practice - 10 minutes", "Running drills - 15 minutes", "Long-distance running - 10 minutes"],
        cooldown: ["Slow walking - 5 minutes", "Leg stretches - 3 minutes"]
    },

    "Table Tennis": {
        warmup: ["Wrist rotations - 2 minutes", "Arm stretches - 3 minutes"],
        main: ["Forehand practice - 10 minutes", "Backhand practice - 10 minutes", "Rally practice - 15 minutes"],
        cooldown: ["Walking - 3 minutes", "Shoulder stretches - 3 minutes"]
    }
};


// Display Selected Routine

const sportButtons = document.querySelectorAll(".sport");

const routineSection = document.getElementById("routineSection");

sportButtons.forEach(button => {
    button.addEventListener("click", function() {

        const sportName = this.dataset.sport;
        const routine = routines[sportName];

        document.getElementById("routineTitle").textContent =
            sportName + " Exercise Routine";

        showExercises("warmupList", routine.warmup);
        showExercises("mainExerciseList", routine.main);
        showExercises("cooldownList", routine.cooldown);

        routineSection.hidden = false;

        routineSection.scrollIntoView({
            behavior: "smooth"
        });
    });
});


// Add Exercise List

function showExercises(elementId, exercises) {

    const list = document.getElementById(elementId);

    list.innerHTML = "";

    exercises.forEach(exercise => {

        const item = document.createElement("li");

        item.textContent = exercise;

        list.appendChild(item);

    });
}


// Close Routine

document.getElementById("closeRoutine").addEventListener("click", function() {

    routineSection.hidden = true;

});

// TOURNAMENT MANAGEMENT

const tournamentForm = document.getElementById("tournamentForm");
const tournamentList = document.getElementById("tournamentList");

// Load saved tournaments safely
let tournaments = [];

try {
    tournaments = JSON.parse(
        localStorage.getItem("sportifyTournaments")
    ) || [];
} catch (error) {
    tournaments = [];
}

// Add sample tournaments if the list is empty
if (tournaments.length === 0) {
    tournaments = [
        {
            name: "Annual Cricket Cup",
            sport: "Cricket",
            date: "2027-01-20",
            venue: "College Ground"
        },
        {
            name: "Football Championship",
            sport: "Football",
            date: "2027-01-25",
            venue: "Sports Stadium"
        }
    ];
}

// Save tournaments
function saveTournaments() {
    localStorage.setItem(
        "sportifyTournaments",
        JSON.stringify(tournaments)
    );

    displayTournaments();
}

// Display tournaments
function displayTournaments() {

    tournamentList.innerHTML = "";

    tournaments.forEach((tournament, index) => {

        const row = document.createElement("tr");

        const values = [
            tournament.name,
            tournament.sport,
            tournament.date,
            tournament.venue
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {

            tournaments.splice(index, 1);

            saveTournaments();

        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        tournamentList.appendChild(row);

    });
}

// Add new tournament
tournamentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const newTournament = {
        name: document.getElementById("tournamentName").value.trim(),
        sport: document.getElementById("tournamentSport").value,
        date: document.getElementById("tournamentDate").value,
        venue: document.getElementById("tournamentVenue").value.trim()
    };

    if (!newTournament.name ||
        !newTournament.sport ||
        !newTournament.date ||
        !newTournament.venue) {

        alert("Please fill in all tournament details.");
        return;
    }

    tournaments.push(newTournament);

    saveTournaments();

    tournamentForm.reset();

    alert("Tournament added successfully!");

});

// Initial display
saveTournaments();

/* =====================================
   PLAYERS MANAGEMENT
===================================== */

// Get HTML elements
const playerForm = document.getElementById("playerForm");
const playerList = document.getElementById("playerList");

// Load saved players from LocalStorage
let players = [];

try {
    players = JSON.parse(
        localStorage.getItem("sportifyPlayers")
    ) || [];
} catch (error) {
    players = [];
}

// Save players
function savePlayers() {
    localStorage.setItem(
        "sportifyPlayers",
        JSON.stringify(players)
    );

    displayPlayers();
    displayAttendance();
    updateDashboardStats();
}

// Display registered players
function displayPlayers() {

    playerList.innerHTML = "";

    players.forEach((player) => {

        const row = document.createElement("tr");

        const values = [
            player.id,
            player.name,
            player.age,
            player.sport,
            player.contact
        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        // Delete button
        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-player-btn";

        deleteButton.addEventListener("click", function() {

            const confirmDelete = confirm(
                "Are you sure you want to delete this player?"
            );

            if (confirmDelete) {

                players = players.filter(
                    p => p.id !== player.id
                );

                savePlayers();

            }

        });

        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        playerList.appendChild(row);

    });

}


// Register a new player
playerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const newPlayer = {

        id: Date.now(),

        name: document.getElementById("playerName").value.trim(),

        age: document.getElementById("playerAge").value,

        sport: document.getElementById("playerSport").value,

        contact: document.getElementById("playerContact").value.trim()

    };

    if (
        !newPlayer.name ||
        !newPlayer.age ||
        !newPlayer.sport ||
        !newPlayer.contact
    ) {

        alert("Please fill in all player details.");

        return;

    }

    players.push(newPlayer);

    savePlayers();

    playerForm.reset();

    alert("Player registered successfully!");

});


/* =====================================
   ATTENDANCE MANAGEMENT
===================================== */

// Get attendance elements
const attendanceDate = document.getElementById("attendanceDate");

const attendanceList = document.getElementById("attendanceList");

const attendanceSummary = document.getElementById("attendanceSummary");


// Get today's date in local time
function getTodayDate() {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(today.getMonth() + 1).padStart(2, "0");

    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


// Set default attendance date
attendanceDate.value = getTodayDate();


// Load saved attendance
let attendanceRecords = {};

try {

    attendanceRecords = JSON.parse(
        localStorage.getItem("sportifyAttendance")
    ) || {};

} catch (error) {

    attendanceRecords = {};

}


// Save attendance records
function saveAttendance() {

    localStorage.setItem(
        "sportifyAttendance",
        JSON.stringify(attendanceRecords)
    );

    displayAttendance();

    updateDashboardStats();

}


// Display attendance table
function displayAttendance() {

    attendanceList.innerHTML = "";

    const selectedDate = attendanceDate.value;

    if (!selectedDate) {

        attendanceSummary.textContent =
            "Please select an attendance date.";

        return;

    }

    // Get records for selected date
    const dailyRecords = attendanceRecords[selectedDate] || {};

    let presentCount = 0;

    let absentCount = 0;

    let unmarkedCount = 0;


    players.forEach(player => {

        const row = document.createElement("tr");

        // Player name
        const nameCell = document.createElement("td");

        nameCell.textContent = player.name;

        row.appendChild(nameCell);


        // Sport
        const sportCell = document.createElement("td");

        sportCell.textContent = player.sport;

        row.appendChild(sportCell);


        // Present button
        const presentCell = document.createElement("td");

        const presentButton = document.createElement("button");

        presentButton.textContent = "Present";

        presentButton.className = "attendance-btn present-btn";

        presentButton.addEventListener("click", function() {

            markAttendance(player.id, "Present");

        });

        presentCell.appendChild(presentButton);

        row.appendChild(presentCell);


        // Absent button
        const absentCell = document.createElement("td");

        const absentButton = document.createElement("button");

        absentButton.textContent = "Absent";

        absentButton.className = "attendance-btn absent-btn";

        absentButton.addEventListener("click", function() {

            markAttendance(player.id, "Absent");

        });

        absentCell.appendChild(absentButton);

        row.appendChild(absentCell);


        // Attendance status
        const statusCell = document.createElement("td");

        const status = dailyRecords[player.id] || "Not Marked";

        statusCell.textContent = status;

        statusCell.className = "attendance-status";

        row.appendChild(statusCell);


        // Count attendance
        if (status === "Present") {

            presentCount++;

        } else if (status === "Absent") {

            absentCount++;

        } else {

            unmarkedCount++;

        }


        attendanceList.appendChild(row);

    });


    // Attendance summary
    attendanceSummary.textContent =
        "Total Players: " + players.length +
        " | Present: " + presentCount +
        " | Absent: " + absentCount +
        " | Not Marked: " + unmarkedCount;

}


// Mark player attendance
function markAttendance(playerId, status) {

    const selectedDate = attendanceDate.value;

    if (!selectedDate) {

        alert("Please select an attendance date.");

        return;

    }

    // Create date record if it doesn't exist
    if (!attendanceRecords[selectedDate]) {

        attendanceRecords[selectedDate] = {};

    }

    // Save player attendance
    attendanceRecords[selectedDate][playerId] = status;

    saveAttendance();

}


// Change attendance date
attendanceDate.addEventListener("change", function() {

    displayAttendance();

});


// Update dashboard cards
function updateDashboardStats() {

    // Total players
    const totalPlayersCard = document.querySelector(
        "#totalPlayersCount"
    );

    if (totalPlayersCard) {

        totalPlayersCard.textContent = players.length;

    }

    // Today's attendance
    const presentCard = document.querySelector(
        "#todayAttendanceCount"
    );

    if (presentCard) {

        const todayRecords = attendanceRecords[getTodayDate()] || {};

        const presentPlayers = Object.values(todayRecords).filter(
            status => status === "Present"
        ).length;

        presentCard.textContent = presentPlayers;

    }

}


// Initial display
displayPlayers();

displayAttendance();

updateDashboardStats();
