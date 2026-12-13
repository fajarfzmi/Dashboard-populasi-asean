
async function loadDashboard() {
    try {
        const response = await fetch("data/population.json");

        if (!response.ok) {
            throw new Error("Dataset gagal dimuat.");
        }

        const data = await response.json();

        const latestYear = Math.max(...data.map(item => item.year));

        const latestData = data
            .filter(item => item.year === latestYear)
            .sort((a, b) => b.population - a.population);

        const countries = [...new Set(data.map(item => item.country))];

        const totalPopulation = latestData.reduce(
            (total, item) => total + item.population, 0
        );

        document.getElementById("dataYear").textContent = latestYear;

        document.getElementById("totalPopulation").textContent =
            (totalPopulation / 1000000).toFixed(2) + " Juta";

        document.getElementById("totalCountries").textContent =
            latestData.length + " Negara";

        document.getElementById("highestCountry").textContent =
            latestData[0].country;

        const labels = latestData.map(item => item.country);

        const populations = latestData.map(
            item => item.population / 1000000
        );

        new Chart(document.getElementById("barChart"), {
            type: "bar",
            data: {
                labels: labels,
                datasets: [{
                    label: "Populasi (Juta Jiwa)",
                    data: populations,
                    backgroundColor: "#2563eb",
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: "Juta Jiwa"
                        }
                    }
                }
            }
        });

        const years = [...new Set(data.map(item => item.year))].sort();

        const topCountries = latestData.slice(0, 5).map(
            item => item.country
        );

        const lineDatasets = topCountries.map((country, index) => {
            const colors = [
                "#2563eb",
                "#16a34a",
                "#f59e0b",
                "#dc2626",
                "#9333ea"
            ];

            return {
                label: country,
                data: years.map(year => {
                    const record = data.find(
                        item => item.country === country && item.year === year
                    );

                    return record ? record.population / 1000000 : null;
                }),
                borderColor: colors[index],
                backgroundColor: colors[index],
                tension: 0.3
            };
        });

        new Chart(document.getElementById("lineChart"), {
            type: "line",
            data: {
                labels: years,
                datasets: lineDatasets
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { position: "bottom" }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        title: {
                            display: true,
                            text: "Juta Jiwa"
                        }
                    }
                }
            }
        });

        new Chart(document.getElementById("pieChart"), {
            type: "pie",
            data: {
                labels: labels,
                datasets: [{
                    data: populations,
                    backgroundColor: [
                        "#2563eb", "#16a34a", "#f59e0b",
                        "#dc2626", "#9333ea", "#0891b2",
                        "#db2777", "#65a30d", "#ea580c",
                        "#6366f1", "#64748b"
                    ],
                    borderWidth: 2,
                    borderColor: "#ffffff"
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: "bottom"
                    }
                }
            }
        });

    } catch (error) {
        console.error(error);
        document.querySelector(".container").innerHTML =
            "<p>Data gagal dimuat. Periksa file population.json.</p>";
    }
}

loadDashboard();
