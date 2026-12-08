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
      <title>TOLIYO Live Patch Test</title>

      <!-- 👇 यहाँ अपनी TOLIYO GUARD की 1-लाइन स्क्रिप्ट पेस्ट करें 👇 -->
      <script src="https://toliyo-base-1.onrender.com/guard.js?key=tly_guard_5941d4fbef486a694a3287e7"></script>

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
          padding: 16px;
        }
        .box {
          background: #1e293b;
          padding: 28px;
          border-radius: 14px;
          text-align: center;
          max-width: 420px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.4);
          border: 1px solid #334155;
        }
        button {
          background: #ef4444;
          color: #ffffff;
          border: none;
          padding: 12px 20px;
          font-size: 16px;
          font-weight: bold;
          border-radius: 8px;
          cursor: pointer;
          margin-top: 16px;
          width: 100%;
        }
        #log {
          margin-top: 16px;
          padding: 12px;
          border-radius: 8px;
          background: #0f172a;
          font-size: 14px;
          color: #cbd5e1;
        }
      </style>
    </head>
    <body>
      <div class="box">
        <h2>🧪 TOLIYO Self-Heal टेस्ट</h2>
        <p>नीचे दिए गए बटन को दबाकर वेबसाइट में असली एरर (Crash) पैदा करें:</p>
        
        <button onclick="triggerCheckoutBug()">💥 Checkout Bug चलाएं</button>
        
        <div id="log">स्थिति: टेस्ट के लिए तैयार...</div>
      </div>

      <script>
        function triggerCheckoutBug() {
          document.getElementById('log').innerHTML = '⚠️ <span style="color:#f87171;">असली एरर आया है! अब TOLIYO डैशबोर्ड चेक करें।</span>';
          // यह जानबूझकर एक असली JavaScript Runtime Error पैदा करेगा
          const cart = undefined;
          console.log(cart.totalPrice); 
        }

        // अगर TOLIYO पैच ने एरर को रोक लिया, तो यह संदेश दिखेगा
        window.addEventListener('error', function(e) {
          if (e.defaultPrevented) {
            document.getElementById('log').innerHTML = '🛡️ <span style="color:#4ade80; font-weight:bold;">TOLIYO Live Patch ने क्रैश को रोक दिया! वेबसाइट सुरक्षित है।</span>';
          }
        });
      </script>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(\`Test site running on port \${PORT}\`);
});
