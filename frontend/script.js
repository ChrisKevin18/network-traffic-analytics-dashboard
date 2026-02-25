const socket = io("http://localhost:5000");

const ctx = document.getElementById("trafficChart").getContext("2d");

const trafficChart = new Chart(ctx, {
    type: "pie",
    data: {
        labels: ["Browsing", "Streaming", "Downloads"],
        datasets: [{
            data: [0,0,0],
            backgroundColor: ["#00c6ff", "#ff512f", "#ffe000"]
        }]
    }
});

socket.on("trafficData", (data) => {
    document.getElementById("total").innerText = data.total + " Mbps";
    document.getElementById("browsing").innerText = data.browsing + " Mbps";
    document.getElementById("streaming").innerText = data.streaming + " Mbps";
    document.getElementById("downloads").innerText = data.downloads + " Mbps";

    trafficChart.data.datasets[0].data = [
        data.browsing,
        data.streaming,
        data.downloads
    ];
    trafficChart.update();
});