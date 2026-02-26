const socket = io("http://localhost:5000");

let historyData = [];
let timestamps = [];
let peakUsage = 0;

const historyChart = new Chart(
    document.getElementById("historyChart"),
    {
        type: "line",
        data: {
            labels: [],
            datasets: [{
                label: "Bandwidth",
                data: [],
                borderColor:"#00f5d4",
                tension:0.4,
                fill:true
            }]
        },
        options: { responsive:true, maintainAspectRatio:false }
    }
);

/* ---------------- LOGIN ---------------- */
function login(){
    const user=document.getElementById("username").value;
    const pass=document.getElementById("password").value;

    if(user==="admin" && pass==="1234"){
        document.getElementById("loginPage").style.display="none";
        document.getElementById("dashboard").style.display="block";
    }else{
        document.getElementById("loginError").innerText="Invalid Credentials";
    }
}

/* ---------------- SOCKET DATA ---------------- */
socket.on("trafficData",(data)=>{

    const total=data.total;
    const now=new Date().toLocaleTimeString();

    historyData.push(total);
    timestamps.push(now);

    if(historyData.length>20){
        historyData.shift();
        timestamps.shift();
    }

    if(total>peakUsage) peakUsage=total;

    updateDashboard(total);
    updateChart();
    runAnalytics();
});

/* ---------------- UPDATE UI ---------------- */
function updateDashboard(total){
    document.getElementById("total").innerText=total+" Mbps";

    if(total>80)
        document.getElementById("alertBox").classList.remove("hidden");
    else
        document.getElementById("alertBox").classList.add("hidden");
}

/* ---------------- UPDATE CHART ---------------- */
function updateChart(){
    historyChart.data.labels=timestamps;
    historyChart.data.datasets[0].data=historyData;
    historyChart.update();
}

/* ---------------- ANALYTICS ---------------- */
function runAnalytics(){

    const avg=historyData.reduce((a,b)=>a+b,0)/historyData.length;
    document.getElementById("movingAvg").innerText=avg.toFixed(2);

    document.getElementById("peak").innerText=peakUsage;

    /* Linear Regression Forecast */
    const forecast=linearRegression(historyData);
    document.getElementById("forecast").innerText=forecast.toFixed(2);

    /* Z-score anomaly detection */
    const std=standardDeviation(historyData);
    const last=historyData[historyData.length-1];
    const z=(last-avg)/std;
    document.getElementById("anomaly").innerText=z.toFixed(2);
}

/* Linear Regression */
function linearRegression(data){
    const n=data.length;
    let sumX=0,sumY=0,sumXY=0,sumXX=0;

    for(let i=0;i<n;i++){
        sumX+=i;
        sumY+=data[i];
        sumXY+=i*data[i];
        sumXX+=i*i;
    }

    const slope=(n*sumXY-sumX*sumY)/(n*sumXX-sumX*sumX);
    const intercept=(sumY-slope*sumX)/n;

    return slope*n+intercept;
}

/* Standard Deviation */
function standardDeviation(data){
    const avg=data.reduce((a,b)=>a+b,0)/data.length;
    const squareDiffs=data.map(v=>Math.pow(v-avg,2));
    const avgSquare=squareDiffs.reduce((a,b)=>a+b,0)/data.length;
    return Math.sqrt(avgSquare);
}

/* ---------------- CSV EXPORT ---------------- */
function exportCSV(){
    let csv="Time,Bandwidth\n";
    for(let i=0;i<historyData.length;i++){
        csv+=timestamps[i]+","+historyData[i]+"\n";
    }

    const blob=new Blob([csv],{type:"text/csv"});
    const url=URL.createObjectURL(blob);

    const a=document.createElement("a");
    a.href=url;
    a.download="network_analytics.csv";
    a.click();
}