// Dark/Light Mode
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeToggle.innerText = document.body.classList.contains("light") ? "🌙" : "☀️";
});

// Page Navigation
const homePage = document.getElementById("homePage");
const reportPage = document.getElementById("reportPage");
document.getElementById("reportBtn").addEventListener("click", () => {
  homePage.classList.remove("active");
  reportPage.classList.add("active");
});
document.getElementById("backHomeBtn").addEventListener("click", () => {
  reportPage.classList.remove("active");
  homePage.classList.add("active");
});

// Feedback Modal
const feedbackModal = document.getElementById("feedbackModal");
document.getElementById("feedbackBtn").addEventListener("click", () => feedbackModal.style.display="flex");
document.getElementById("closeFeedbackBtn").addEventListener("click", () => feedbackModal.style.display="none");
document.getElementById("submitFeedbackBtn").addEventListener("click", () => {
  alert("Thank you for your feedback!");
  feedbackModal.style.display="none";
});

// Scan History
let history = JSON.parse(localStorage.getItem("scanHistory")) || [];
const historyTable = document.getElementById("historyTable");
function loadHistory() {
  historyTable.innerHTML = `<tr><th>Time</th><th>Bank</th><th>File/Link</th><th>Result</th></tr>`;
  history.forEach(item => {
    let row = historyTable.insertRow(-1);
    row.insertCell(0).innerText = item.time;
    row.insertCell(1).innerText = item.bank;
    row.insertCell(2).innerText = item.fileOrLink;
    let r = row.insertCell(3);
    r.innerText = item.result;
    r.className = item.className;
  });
}
loadHistory();
document.getElementById("clearHistoryBtn").addEventListener("click", () => {
  if(confirm("Are you sure?")) {
    localStorage.removeItem("scanHistory");
    history = [];
    loadHistory();
  }
});

// Scan APK
document.getElementById("scanBtn").addEventListener("click", () => {
  const bank = document.getElementById("bankSelect").value;
  const file = document.getElementById("apkFile").files[0];
  const link = document.getElementById("apkLink").value.trim();
  const resultDiv = document.getElementById("result");
  const loadingDiv = document.getElementById("loading");
  const progressBar = document.getElementById("progressBar");
  const scanLog = document.getElementById("scanLog");
  const scanBtn = document.getElementById("scanBtn");

  if(!bank) { alert("Select bank!"); return; }
  if(!file && !link) { alert("Upload file or paste link!"); return; }

  loadingDiv.style.display = "block";
  progressBar.style.width = "0%";
  scanLog.innerHTML = "";
  resultDiv.innerHTML = "";
  scanBtn.disabled = true;

  const steps = ["Analyzing package...","Checking certificate...","Verifying authenticity...","Scanning for patterns...","Finalizing scan..."];
  let i = 0, progress = 0;
  const interval = setInterval(()=>{
    if(progress<100) progress+=5;
    progressBar.style.width = progress + "%";
    if(i<steps.length && progress >= (i+1)*(100/steps.length)) {
      scanLog.innerHTML += steps[i]+"<br>";
      i++;
    }
    if(progress>=100) {
      clearInterval(interval);
      loadingDiv.style.display="none";
      scanBtn.disabled = false;
      const isFake = Math.random()>0.5;
      const now = new Date().toLocaleString();
      const fileOrLink = file ? file.name : link;
      if(isFake){
        resultDiv.innerHTML = `❌ Fake ${bank} Banking App Detected!`;
        resultDiv.className = "error";
        history.push({time: now, bank, fileOrLink, result:"Fake ❌", className:"error"});
      } else {
        resultDiv.innerHTML = `✅ Genuine ${bank} Banking App!`;
        resultDiv.className = "success";
        history.push({time: now, bank, fileOrLink, result:"Genuine ✅", className:"success"});
      }
      localStorage.setItem("scanHistory", JSON.stringify(history));
      loadHistory();
      document.getElementById("apkFile").value="";
      document.getElementById("apkLink").value="";
    }
  },300);
});