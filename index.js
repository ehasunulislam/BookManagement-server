const express = require('express')
const app = express()
const port = process.env.PORT || 5000;
const cors = require("cors");
require("dotenv").config();


// middleware
app.use(express.json());
app.use(cors());

/* mongodb functionality start */

/* mongodb functionality env */


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`server is running on port http://localhost:${port}`)
})
