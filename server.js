import express from "express"

const app = express()

const PORT = 3008


app.get("/", (req, res) => {
  res.send("This is a live server")
})

app.get("/home", (req, res) => {
  res.send("Welcome to the home page")
})

app.get("/contact-us", (req, res) => {
  res.send("Contact us")
})

app.get("/about", (req, res) => {
  res.send("about us")
})

app.listen(PORT, () => {
  console.log(`Server is running at: http://localhost:${PORT}`)
})