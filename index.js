const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello from EC2 🚀');
});

app.listen(3000, '0.0.0.0', () => {
  console.log('✅ Server running on http://<your-ec2-public-ip>:3000');
});
