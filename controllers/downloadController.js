const { spawn } = require("child_process");
const path = require("path");

exports.home = (req, res) => {
  res.render("home");
};

exports.download = (req, res) => {
  const { url } = req.body;

  const output = path.join(__dirname, "..", "downloads", "%(title)s.%(ext)s");

  const process = spawn("yt-dlp", ["-o", output, url]);

  process.stdout.on("data", (data) => {
    console.log(data.toString());
  });

  process.stderr.on("data", (data) => {
    const output = data.toString();

    console.log(output);

    const match = output.match(/(\d+(\.\d+)?)%/);

    if (match) {
      const percent = parseFloat(match[1]);

      req.io.emit("progress", {
        percent,
      });
    }
  });

  process.on("close", () => {
    req.io.emit("progress", {
      percent: 100,
    });

    console.log("Download Completed");
  });

  res.send("Download Started");
};
