require('dotenv').config()


const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
    res.send("Mubbu")
})

app.get('/login', (req, res) => {
    res.send('<h1>Please Login at TechMubbu</h1>')
})
app.get('/login/github', (req, res) => {
    res.send('<h2>Tech-Husamuddin</h2>')
})


app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
