const express = require('express')
const router = express.Router();
const Appointment = require('../models/Appointments')

router.route('/').get((req, res) => {
    Appointment.find()
        .then(appointments => res.json(appointments))
        .catch(error => {
            res.status(400).json('Error:' + error);
        })
})

//Add new Appointment
router.route('/add').post((req, res) => {
    const { patientName, doctorName, date } = req.body;
    const newAppointment = new Appointment({ patientName, doctorName, date });

    newAppointment.save()
        .then(savedAppointment => res.json(savedAppointment))
        .catch(error => res.status(400).json("Error" + error))
})

//Update appointment data
router.route('/update/:id').post((req, res) => {
    Appointment.findById(req.params.id)
        .then(appointment => {
            appointment.patientName = req.body.patientName;
            appointment.doctorName = req.body.doctorName;
            appointment.date = req.body.date;

            appointment.save()
                .then(
                    () => res.json('Appontment updated!')
                )
                .catch(error => res.status(400).json('Error' + error))
        })
})

//Delete appointment
router.route('/delete/:id')
    .delete((req, res) => {
        Appointment.findByIdAndDelete(req.params.id)
            .then(
                () => {
                    res.json('Appontment deleted')
                }
            )
            .catch(error => {
                res.status(400).json('Error: ' + error);
            })
    })

module.exports = router;