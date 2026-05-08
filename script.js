// Dark Mode

const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Chart

const ctx = document.getElementById("healthChart");

new Chart(ctx, {
  type: "line",

  data: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],

    datasets: [{
      label: "Heart Rate",

      data: [72, 75, 78, 74, 80, 76],

      borderColor: "#2563eb",

      backgroundColor: "rgba(37,99,235,0.2)",

      fill: true,

      tension: 0.4
    }]
  },

  options: {
    responsive: true
  }
});