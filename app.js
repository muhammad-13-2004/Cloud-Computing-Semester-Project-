const express = require("express");
const os = require("os");

const app = express();
const PORT = 3000;

let visitorCount = 0;

app.get("/", (req, res) => {
  visitorCount++;

  res.send(`
        <html>
        <head>
            <title>AWS Docker Kubernetes Project</title>
            <style>
                body {
                    font-family: Arial;
                    text-align: center;
                    padding: 50px;
                    background: #f4f4f4;
                }
                .box {
                    background: white;
                    padding: 30px;
                    border-radius: 10px;
                    display: inline-block;
                    box-shadow: 0 0 10px rgba(0,0,0,0.1);
                }
            </style>
        </head>
        <body>
            <div class="box">
                <h1>Cloud Computing Project</h1>
                <p><strong>Timestamp:</strong> ${new Date()}</p>
                <p><strong>Container ID:</strong> ${os.hostname()}</p>
                <p><strong>Visitor Count:</strong> ${visitorCount}</p>
            </div>
        </body>
        </html>
    `);
});

app.get("/health", (req, res) => {
  res.json({ status: "healthy" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
