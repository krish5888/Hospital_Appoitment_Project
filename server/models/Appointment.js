import mongoose from "mongoose";

const AppointmentSchema = new mongoose.Schema({

    doctorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    patientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },

    date: {
        type: String,
        required: true
    },

    startTime: {
        type: String,
        required: true
    },

    endTime: {
        type: String,
        required: true
    },

    illness: {
        type: String,
        default: ""
    },

    status: {
        type: String,
        default: "Available"
    }

});

const Appointment = mongoose.model("Appointment", AppointmentSchema);

export default Appointment;