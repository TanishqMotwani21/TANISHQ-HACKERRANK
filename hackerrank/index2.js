const students = [
    { id: 1, name: "Alice Johnson", score: 85 },
    { id: 2, name: "Bob Smith", score: 92 },
    { id: 3, name: "Charlie Brown", score: 78 },
    { id: 4, name: "David Wilson", score: 96 },
    { id: 5, name: "Emma Davis", score: 88 },
    { id: 6, name: "Frank Miller", score: 72 },
    { id: 7, name: "Grace Taylor", score: 95 },
    { id: 8, name: "Henry Thomas", score: 81 },
    { id: 9, name: "Isabella Moore", score: 90 },
    { id: 10, name: "Jack Anderson", score: 67 },
    { id: 11, name: "Sophia Martin", score: 98 },
    { id: 12, name: "Liam White", score: 76 },
    { id: 13, name: "Olivia Harris", score: 84 },
    { id: 14, name: "Noah Clark", score: 91 },
    { id: 15, name: "Mia Lewis", score: 79 }
];

const initial = document.querySelector("#initial-table");
const sortedTable = document.querySelector("#sorted-table");
const input = document.querySelector("#input");

function renderTable(table, data) {
    table.innerHTML = "";
    table.style.border = "1px solid black";

    for (const elem of data) {
        const tr = document.createElement("tr");
        const td1 = document.createElement("td");
        const td2 = document.createElement("td");
        const td3 = document.createElement("td");

        td1.textContent = elem.id;
        td2.textContent = elem.name;
        td3.textContent = elem.score;

        tr.append(td1, td2, td3);
        table.appendChild(tr);
    }
}

renderTable(initial, students);

function sortTable() {
    const sorted = students.sort((a, b) => b.score - a.score);
    renderTable(sortedTable, sorted);
}

input.addEventListener("input", () => {
    const searchText = input.value.toLowerCase();
    const filteredStudents = students.filter((student) =>
        student.name.toLowerCase().includes(searchText)
    );
    renderTable(initial, filteredStudents);
});