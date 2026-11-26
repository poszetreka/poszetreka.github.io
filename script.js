/* =========================================
   Data Visualization Dashboard
   Built with Chart.js
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
    Chart.defaults.font.family = "Inter";
    Chart.defaults.font.size = 12;
    Chart.defaults.color = "#475569";
    Chart.defaults.borderColor = "#e2e8f0";

    // ---------------------------------------------------------
    // Sample Data
    // ---------------------------------------------------------
    const months = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    const revenueData = [42000, 48500, 51200, 47800, 55300, 61000, 58200, 64500, 67800, 71200, 74500, 79800];
    const usersData = [32000, 34500, 37800, 36200, 40500, 43200, 41800, 45500, 47200, 49800, 52100, 55400];

    const segmentLabels = ["Enterprise", "Small Business", "Freelancer", "Startup"];
    const segmentData = [18500, 15200, 12400, 9300];

    const regionLabels = ["North America", "Europe", "Asia-Pacific", "South America", "Africa", "Middle East"];
    const regionData = [22400, 14800, 11600, 4200, 1800, 600];

    // ---------------------------------------------------------
    // Revenue Line Chart
    // ---------------------------------------------------------
    const revenueCtx = document.getElementById("revenueChart").getContext("2d");
    new Chart(revenueCtx, {
        type: "line",
        data: {
            labels: months,
            datasets: [
                {
                    label: "Monthly Revenue (USD)",
                    data: revenueData,
                    borderColor: "#2563eb",
                    backgroundColor: "rgba(37, 99, 235, 0.1)",
                    borderWidth: 3,
                    pointBackgroundColor: "#2563eb",
                    pointBorderColor: "#ffffff",
                    pointBorderWidth: 3,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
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
                    displayColors: false,
                    callbacks: {
                        label: (ctx) => `$${ctx.parsed.y.toLocaleString()}`
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: { size: 12 },
                        color: "#64748b"
                    }
                },
                y: {
                    grid: {
                        color: "#f1f5f9"
                    },
                    ticks: {
                        font: { size: 12 },
                        color: "#64748b",
                        callback: (value) => `$${(value / 1000).toFixed(0)}K`
                    },
                    beginAtZero: true
                }
            },
            animation: {
                duration: 1500,
                easing: "easeOutQuart"
            }
        }
    });

    // ---------------------------------------------------------
    // User Growth Doughnut Chart
    // ---------------------------------------------------------
    const usersCtx = document.getElementById("usersChart").getContext("2d");
    new Chart(usersCtx, {
        type: "doughnut",
        data: {
            labels: segmentLabels,
            datasets: [
                {
                    label: "Users by Segment",
                    data: segmentData,
                    backgroundColor: [
                        "#2563eb",
                        "#0ea5e9",
                        "#10b981",
                        "#f59e0b"
                    ],
                    borderColor: "#ffffff",
                    borderWidth: 3,
                    hoverOffset: 20
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "70%",
            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        padding: 20,
                        font: { size: 13 },
                        color: "#475569",
                        boxWidth: 16
                    }
                },
                tooltip: {
                    backgroundColor: "rgba(15, 23, 42, 0.9)",
                    titleColor: "#ffffff",
                    bodyColor: "#cbd5e1",
                    padding: 12,
                    cornerRadius: 8,
                    callbacks: {
                        label: (ctx) => {
                            const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
                            const pct = ((ctx.parsed / total) * 100).toFixed(1);
                            return `${ctx.label}: ${ctx.parsed.toLocaleString()} (${pct}%)`;
                        }
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: "easeOutQuart"
            }
        }
    });

    // ---------------------------------------------------------
    // Geography Bar Chart
    // ---------------------------------------------------------
    const geographyCtx = document.getElementById("geographyChart").getContext("2d");
    new Chart(geographyCtx, {
        type: "bar",
        data: {
            labels: regionLabels,
            datasets: [
                {
                    label: "Users by Region",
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
                    beginAtZero: true
                },
                y: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: { size: 13 },
                        color: "#334155",
                        font: { weight: "600" }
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
