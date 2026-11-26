/* =========================================
   Single Bar Chart Visualization
   Built with Chart.js
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
    Chart.defaults.font.family = "Inter";
    Chart.defaults.font.size = 12;
    Chart.defaults.color = "#475569";
    Chart.defaults.borderColor = "#e2e8f0";

    // ---------------------------------------------------------
    // Sample Data: Users by Region
    // ---------------------------------------------------------
    const regionLabels = ["North America", "Europe", "Asia-Pacific", "South America", "Africa", "Middle East"];
    const regionData = [22400, 14800, 11600, 4200, 1800, 600];

    // ---------------------------------------------------------
    // Horizontal Bar Chart
    // ---------------------------------------------------------
    const ctx = document.getElementById("regionChart").getContext("2d");
    new Chart(ctx, {
        type: "bar",
        data: {
            labels: regionLabels,
            datasets: [
                {
                    label: "Active Users",
                    data: regionData,
                    backgroundColor: [
                        "#2563eb",
                        "#0ea5e9",
                        "#10b981",
                        "#f59e0b",
                        "#ef4444",
                        "#8b5cf6"
                    ],
                    borderRadius: 6,
                    barPercentage: 0.7,
                    categoryPercentage: 0.8
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: "y",
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: "rgba(15, 23, 42, 0.9)",
                    titleColor: "#ffffff",
                    bodyColor: "#cbd5e1",
                    padding: 12,
                    cornerRadius: 8,
                    callbacks: {
                        label: (ctx) => `${ctx.parsed.x.toLocaleString()} users`
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: "#f1f5f9"
                    },
                    ticks: {
                        font: { size: 12 },
                        color: "#64748b",
                        callback: (value) => value.toLocaleString()
                    },
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: "Number of Users",
                        color: "#64748b",
                        font: { size: 13, weight: "600" }
                    }
                },
                y: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: { size: 13 },
                        color: "#334155",
                        weight: "600"
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: "easeOutQuart"
            }
        }
    });
});
