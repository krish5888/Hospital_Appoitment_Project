
import { useState, useEffect } from "react";
import axios from "axios";

function Patient() {

    const user = JSON.parse(localStorage.getItem("user"));

    const [doctors, setDoctors] = useState([]);
    const [doctorId, setDoctorId] = useState("");
    const [date, setDate] = useState("");

    const [slots, setSlots] = useState([]);
    const [slotId, setSlotId] = useState("");

    const [illness, setIllness] = useState("");
    const [history, setHistory] = useState([]);

    const [message, setMessage] = useState("");



    const getDoctors = async () => {

        try {

            const response = await axios.get(
                "http://localhost:5004/api/user/doctors"
            );

            setDoctors(response.data.data);

        }
        catch (error) {
            setMessage("Error loading doctors");
        }

    };

   const getSlots = async () => {

        try {

            const response = await axios.get(
                `http://localhost:5004/api/appointment/available/${doctorId}/${date}`
            );

            setSlots(response.data.data);

            setSlotId("");

            if (response.data.data.length === 0) {
                setMessage("No slots available");
            }
            else {
                setMessage("Available slots displayed");
            }

        }
        catch (error) {
            setMessage("Error loading slots");
        }

    };



    const bookAppointment = async () => {

        try {

            const response = await axios.post(
                `http://localhost:5004/api/appointment/book/${slotId}`,
                {
                    patientId: user._id,
                    illness: illness
                }
            );

            setMessage(response.data.message);

            if (response.data.data) {

                getSlots();

                setIllness("");

            }

        }
        catch (error) {
            setMessage("Booking failed");
        }

    };



    const getHistory = async () => {

        try {

            const response = await axios.get(
                `http://localhost:5004/api/appointment/history/${user._id}`
            );

            setHistory(response.data.data);

        }
        catch (error) {
            setMessage("Error loading history");
        }

    };



    useEffect(() => {

        getDoctors();

    }, []);

    const logout = () => {
        localStorage.removeItem("user");
        window.location.href = "/";
    };


    return (

        <div className="container mt-4">

            <div className="d-flex justify-content-between">

                <div className="dashboard-heading">
                    <div>
                        <h3>Patient Dashboard</h3>
                        <p className="text-muted mb-0">
                            Find doctors and manage your appointments
                        </p>
                    </div>

                    <button className="btn btn-danger" onClick={logout}>
                        Logout
                    </button>
                </div>

            </div>

            <h5 className="mt-3">Welcome {user.name}</h5>

            <hr />
            <h4>Search Doctor</h4>
            <div className="mb-3">
                <label>Select Doctor</label>
                <select className="form-select" value={doctorId} onChange={(e) => setDoctorId(e.target.value)}>
                    <option value="">Select Doctor</option>
                    {doctors.map((doc) => (
                        <option key={doc._id} value={doc._id}>
                            {doc.name} - {doc.specialization}
                        </option>
                    ))}
                </select>
            </div>
            <div className="mb-3">
                <label>Appointment Date</label>
                <input type="date" className="form-control" value={date} onChange={(e) => setDate(e.target.value)} />

            </div>

            <button className="btn btn-primary" onClick={getSlots} disabled={!doctorId || !date}>
                Search Available Slots
            </button>
            <hr />
            <h4>Available Slots</h4>
            <div className="row">
                {slots.map((item) => (
                    <div className="col-md-3 mb-3" key={item._id}>
                        <button
                            className={
                                slotId === item._id
                                    ? "btn btn-success w-100"
                                    : "btn btn-outline-primary w-100"
                            }
                            onClick={() => setSlotId(item._id)}
                        >
                            {item.startTime} - {item.endTime}
                        </button>
                    </div>
                ))}
            </div>
            {slotId && (
                <div className="mt-3">
                    <h4>Book Appointment</h4>
                    <div className="mb-3">
                        <label>Brief Illness Information</label>
                        <input type="text" className="form-control" value={illness} onChange={(e) => setIllness(e.target.value)} placeholder="Enter your illness" />
                    </div>
                    <button className="btn btn-success" onClick={bookAppointment}>
                        Book Appointment
                    </button>
                </div>
            )}
            {message && (
                <div className="alert alert-info mt-3">
                    {message}
                </div>
            )}
            <hr />
            <h4>Appointment History</h4>
            <button className="btn btn-primary mb-3" onClick={getHistory}>
                View History
            </button>
            <div className="table-responsive">
                <table className="table table-bordered table-hover">
                    <thead>
                        <tr>
                            <th>Doctor</th>
                            <th>Email</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Illness</th>
                        </tr>
                    </thead>
                    <tbody>
                        {history.map((item) => (
                            <tr key={item._id}>
                                <td>{item.doctorId?.name}</td>
                                <td>{item.doctorId?.email}</td>
                                <td>{item.date}</td>
                                <td>{item.startTime} - {item.endTime} </td>
                                <td>{item.illness}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
export default Patient;
