const express = require('express');
const app = express();
app.use(express.json());
app.use(express.static(__dirname));

let confessions = [];

app.post('/confess', (req, res) => {
  const { message, category } = req.body;
  if(!message) return res.json({ error: 'EMPTY' });
  confessions.push({ message, category, time: new Date().toISOString() });
  console.log('NEW CONFESSION:', category, message);
  res.json({ success: true });
});

// PRETTY ADMIN PAGE
app.get('/admin-confessions', (req, res) => {
  const cards = confessions.map((c, i) => `
    <div style="background:#1e1b4b;border:2px solid #312e81;border-radius:14px;padding:16px;margin-bottom:14px;text-align:left">
      <div style="font-size:12px;color:#a5b4fc;margin-bottom:8px">#${i+1} • ${c.category} • ${new Date(c.time).toLocaleString()}</div>
      <div style="font-size:16px;line-height:1.6;color:#fff;font-family:Arial,sans-serif">${c.message.replace(/</g,'&lt;')}</div>
      <button onclick="copyText(${i})" style="margin-top:10px;background:linear-gradient(90deg,#2563EB,#9333EA);color:#fff;border:none;padding:10px 14px;border-radius:10px;font-weight:900;cursor:pointer">COPY FOR CHANNEL 📋</button>
    </div>
  `).join('') || '<p style="color:#a5b4fc">No confessions yet. Share your link!</p>';

  res.send(`
  <!DOCTYPE html>
  <html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>DA-LICCO Admin - Confessions</title>
  <style>*{margin:0;padding:0;box-sizing:border-box;font-family:'Arial Black',Arial,sans-serif} body{background:#070310;color:#fff;padding:20px} .wrap{max-width:500px;margin:0 auto;text-align:center} .card{background:#0f0a24;border:2px solid #2a1a5e;border-radius:20px;padding:24px} h1{font-size:24px} h1 span{color:#A855F7} .sub{color:#a5b4fc;font-size:13px;margin:10px 0 18px} .count{background:linear-gradient(90deg,#1e40af,#6d28d9);padding:10px;border-radius:12px;margin-bottom:18px;font-size:14px}</style>
  </head><body><div class="wrap"><div class="card">
  <h1>DA-LICCO <span>ADMIN 👑</span></h1>
  <p class="sub">PRIVATE - ONLY YOU CAN SEE THIS</p>
  <div class="count">TOTAL CONFESSIONS: ${confessions.length} 💬</div>
  <div id="list">${cards}</div>
  <p style="margin-top:16px;font-size:12px;color:#a5b4fc">Refresh page to see new ones</p>
  </div></div>
  <script>
  const data = ${JSON.stringify(confessions)};
  function copyText(i){
    navigator.clipboard.writeText(data[i].message);
    alert('Copied! Paste to channel 👑');
  }
  </script>
  </body></html>
  `);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Confessions running on', PORT));
