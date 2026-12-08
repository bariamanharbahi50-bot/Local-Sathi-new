const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="hi">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Render Test App</title>
      <style>
        body {
          font-family: system-ui, sans-serif;
          background-color: #0f172a;
          color: #ffffff;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          margin: 0;
        }
        .box {
          background: #1e293b;
          padding: 30px;
          border-radius: 12px;
          text-align: center;
          box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        }
        button {
          background: #38bdf8;
          color: #0f172a;
          border: none;
          padding: 10px 20px;
          font-size: 16px;
          font-weight: bold;
          border-radius: 8px;
          cursor: pointer;
          margin-top: 15px;
        }
      </style>
    </head>
    <body>
      <div class="box">
        <h1>🚀 Render टेस्ट ऐप लाइव है!</h1>
        <p>GitHub से Render पर डिप्लॉयमेंट सफल रहा।</p>
        <button onclick="checkApi()">सर्वर टेस्ट करें</button>
        <p id="status" style="color: #4ade80; margin-top: 15px;"></p>
      </div>

      <script>
        async function checkApi() {
          const res = await fetch('/api/test');
          const data = await res.json();
          document.getElementById('status').innerText = data.message;
        }
      </script>
    </body>
    </html>
  `);
});

app.get('/api/test', (req, res) => {
  res.json({ message: '✅ बैकएंड API सही काम कर रहा है!' });
});

app.listen(PORT, () => {
  console.log(\`Server running on port \${PORT}\`);
});
