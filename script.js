let chart;

function predictStock() {
    const stock = document.getElementById("stock").value.toUpperCase();

    if (stock === "") {
        alert("Please enter stock symbol");
        return;
    }

    let prices = [];
    for (let i = 0; i < 10; i++) {
        prices.push(Math.floor(Math.random() * 100) + 100);
    }

    let currentPrice = prices[prices.length - 1];
    let total = 0;

    for (let i = 0; i < prices.length; i++) {
        total += prices[i];
    }

    let average = total / prices.length;

    document.getElementById("price").innerText =
        `Current Price (${stock}): $${currentPrice}`;

    document.getElementById("prediction").innerText =
        average > currentPrice ? "📈 Price Will Rise" : "📉 Price May Fall";

    drawChart(prices);
}

function drawChart(data) {
    const ctx = document.getElementById("stockChart").getContext("2d");

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {
        type: "line",
        data: {
            labels: ["Day1","Day2","Day3","Day4","Day5","Day6","Day7","Day8","Day9","Day10"],
            datasets: [{
                label: "Stock Price",
                data: data,
                borderWidth: 2,
                tension: 0.4,
                fill: true
            }]
        }
    });
}
