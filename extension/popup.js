let comments = [];
let chart = null;
let currentChartType = "pie";
let lastResult = null;

// SCRAPE COMMENTS
document.getElementById("scrapeBtn").onclick = async () => {
  comments = [];

  chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
    chrome.scripting.executeScript(
      {
        target: { tabId: tab.id },
        func: () => {
          const nodes = document.querySelectorAll("#content-text");
          return Array.from(nodes).map(n => n.innerText);
        }
      },
      (results) => {
        comments = results[0].result;
        alert(`Scraped ${comments.length} comments`);
      }
    );
  });
};

// ANALYZE SENTIMENT
document.getElementById("analyzeBtn").onclick = async () => {
  if (comments.length === 0) {
    alert("No comments scraped yet!");
    return;
  }

  const response = await fetch("http://127.0.0.1:5000/analyze", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ comments })
  });

  lastResult = await response.json();
  drawChart(lastResult);
};

// TOGGLE CHART TYPE
document.getElementById("toggleChartBtn").onclick = () => {
  if (!lastResult) return;

  currentChartType = currentChartType === "pie" ? "bar" : "pie";
  drawChart(lastResult);
};

// DRAW CHART + STATS
function drawChart(data) {
  document.getElementById("stats").innerText =
    `Total Comments: ${data.total}
Positive: ${data.positive}
Negative: ${data.negative}
Neutral: ${data.neutral}`;

  if (chart) {
    chart.destroy();
  }

  chart = new Chart(document.getElementById("chart"), {
    type: currentChartType,
    data: {
      labels: ["Positive", "Negative", "Neutral"],
      datasets: [{
        data: [data.positive, data.negative, data.neutral]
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
}
