const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const PORT = process.env.PORT || 5000

const patientsRouter = require('./routes/patients')
const doctorsRouter = require('./routes/doctors')
const appointmentsRouter = require('./routes/appointments')

const app = express()
app.use(cors())
app.use(express.json())

// MongoDB Connection — validate env and improve logging
if (!process.env.DB_URL) {
  console.error('Missing DB_URL in .env - please add DB_URL=<your mongo uri>')
  process.exit(1)
}

mongoose
  .connect(process.env.DB_URL)
  .then(() => {
    console.log('MongoDB database connection established successfully')
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err && err.message ? err.message : err)
    process.exit(1)
  })

app.use('/patients', patientsRouter)
app.use('/doctors', doctorsRouter)
app.use('/appointments', appointmentsRouter)

app.listen(PORT, () => {
  console.log(`Server is running on the port ${PORT}`)
})