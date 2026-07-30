const socket = io();

socket.on("progress", (data) => {
  console.log("Received:", data);

  document.getElementById("progress-bar").style.width = data.percent + "%";
  document.getElementById("percentage").innerText = data.percent + "%";
});
