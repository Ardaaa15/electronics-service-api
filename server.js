const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

let services = [
  { id: 1, name: "Servis AC", price: 150000 },
  { id: 2, name: "Servis Laptop", price: 200000 },
  { id: 3, name: "Servis TV", price: 180000 }
];

app.get('/api/services', (req, res) => {
  res.json(services);
});

app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
