
import express from "express";

import Appointment from "../models/Appointment.js";
import User from "../models/User.js";

const router = express.Router();


export const createSlots = async (req, res) => {

    try {

        const { doctorId, date, startTime, endTime } = req.body;

        const start = new Date("2000-01-01 " + startTime);
        const end = new Date("2000-01-01 " + endTime);

        if (startTime < "10:00" || endTime > "19:00" ||
            (end - start) / 60000 !== 30) {

            return res.json({
                message: "Time must be between 10 AM to 7 PM and duration must be 30 minutes"
            });

        }

        const slot = await Appointment.create({
            doctorId: doctorId,
            date: date,
            startTime: startTime,
            endTime: endTime,
            status: "Available"
        });

        res.json({
            message: "Slot Created Successfully",
            data: slot
        });

    }
    catch (error) {

        res.json({ message: error.message });

    }

};

export const todayAppointments = async (req, res) => {

    try {

        const today = new Date();
        const date = today.toLocaleDateString("en-CA");

        const appointments = await Appointment.find({

            doctorId: req.params.id,
            date: date

        }).populate("patientId", "name email");

        res.json({

            message: "Today's Appointment List",
            data: appointments

        });

    }
    catch (error) {

        res.json({
            message: error.message
        });

    }

};

export const dateAppointments = async (req, res) => {

    try {

        const appointments = await Appointment.find({

            doctorId: req.params.id,
            date: req.params.date

        }).populate("patientId", "name email");

        res.json({

            message: "Appointment List",
            data: appointments

        });

    }
    catch (error) {

        res.json({
            message: error.message
        });

    }

};

export const availableSlots = async (req, res) => {

    try {

        const slots = await Appointment.find({

            doctorId: req.params.doctorId,
            date: req.params.date,
            status: "Available"

        });

        res.json({

            message: "Available Slots",
            data: slots

        });

    }
    catch (error) {

        res.json({
            message: error.message
        });

    }

};

export const bookAppointment = async (req, res) => {

    try {

        const { patientId, illness } = req.body;

        const patient = await User.findById(patientId);

        if (!patient || patient.role !== "patient") {

            return res.json({
                message: "Patient Not Found"
            });

        }

        const appointment = await Appointment.findOneAndUpdate(

            {
                _id: req.params.id,
                status: "Available"
            },

            {
                patientId: patientId,
                illness: illness,
                status: "Booked"
            },

            {
                new: true
            }

        );

        if (!appointment) {

            return res.json({
                message: "Slot Not Available or Already Booked"
            });

        }

        res.json({

            message: "Appointment Booked Successfully",
            data: appointment

        });

    }
    catch (error) {

        res.json({
            message: error.message
        });

    }

};

export const appointmentHistory = async (req, res) => {

    try {

        const appointments = await Appointment.find({

            patientId: req.params.id,
            status: "Booked"

        }).populate("doctorId", "name email");

        res.json({

            message: "Appointment History",
            data: appointments

        });

    }
    catch (error) {

        res.json({
            message: error.message
        });

    }

};

router.post("/create", createSlots);

router.get("/today/:id", todayAppointments);

router.get("/date/:id/:date", dateAppointments);

router.get("/available/:doctorId/:date", availableSlots);

router.post("/book/:id", bookAppointment);

router.get("/history/:id", appointmentHistory);


export default router;
