const socket = io("http://localhost:5000");

const pieCtx = document.getElementById("trafficChart").getContext("2d");
const historyCtx = document.getElementById("historyChart").getContext("2d");

let historyData = [];

const trafficChart = new Chart(pieCtx, {
    type: "pie",
    data: {
        labels: ["Browsing", "Streaming", "Downloads"],
        datasets: [{
            data: [0,0,0],
            backgroundColor: ["#00c6ff", "#ff512f", "#ffe000"]
        }]
    }
});

const historyChart = new Chart(historyCtx, {
    type: "line",
    data: {
        labels: [],
        datasets: [{
            label: "Total Bandwidth (Mbps)",
            data: [],
            borderColor: "#00ffcc",
            fill: false,
            tension: 0.3
        }]
    }
});

socket.on("trafficData", (data) => {

    document.getElementById("total").innerText = data.total + " Mbps";
    document.getElementById("browsing").innerText = data.browsing + " Mbps";
    document.getElementById("streaming").innerText = data.streaming + " Mbps";
    document.getElementById("downloads").innerText = data.downloads + " Mbps";

    // Update Pie Chart
    trafficChart.data.datasets[0].data = [
        data.browsing,
        data.streaming,
        data.downloads
    ];
    trafficChart.update();

    // Update Line Chart
    if (historyData.length > 10) {
        historyData.shift();
        historyChart.data.labels.shift();
    }

    historyData.push(data.total);
    historyChart.data.labels.push(new Date().toLocaleTimeString());
    historyChart.data.datasets[0].data = historyData;
    historyChart.update();
});
const tbody = document.querySelector("#usersTable tbody");
tbody.innerHTML = "";

data.users.forEach(user => {
    const row = `<tr>
        <td>${user.ip}</td>
        <td>${user.usage}</td>
    </tr>`;
    tbody.innerHTML += row;
});