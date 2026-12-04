
import { useState } from "react";
import axios from "axios";

function Doctor() {

    const user = JSON.parse(localStorage.getItem("user"));

    const [date, setDate] = useState("");
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");

    const [appointments, setAppointments] = useState([]);
    const [message, setMessage] = useState("");


    const createSlot = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(
                "http://localhost:5004/api/appointment/create",
                {
                    doctorId: user._id,
                    date: date,
                    startTime: startTime,
                    endTime: endTime
                }
            );

            setMessage(response.data.message);

        }
        catch (error) {
            setMessage("Error creating slot");
        }

    };

    const todayAppointments = async () => {
        try {
            const response = await axios.get(`http://localhost:5004/api/appointment/today/${user._id}`);
            setAppointments(response.data.data);
        }
        catch (error) {
            setMessage("Error loading appointments");
        }
    };

    const searchAppointments = async () => {
        try {
            const response = await axios.get(`http://localhost:5004/api/appointment/date/${user._id}/${date}`);
            setAppointments(response.data.data);
        }
        catch (error) {
            setMessage("Error searching appointments");
        }

    };

    const logout = () => {
        localStorage.removeItem("user");
        window.location.href = "/";
    };
    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between">
                
                <div className="dashboard-heading">
    <div>
        <h3>Doctor Dashboard</h3>
        <p className="text-muted mb-0">
            Manage your appointments and availability
        </p>
    </div>

    <button className="btn btn-danger" onClick={logout}>
        Logout
    </button>
</div>
            </div>
            <h5 className="mt-3">Welcome {user.name}</h5>
            <hr />
            <h4>Create Appointment Slot</h4>
            <form onSubmit={createSlot}>
                <div className="mb-3">
                    <label>Date</label>
                    <input type="date" className="form-control" value={date} onChange={(e) => setDate(e.target.value)} required/>
                </div>

                <div className="mb-3">
                    <label>Start Time</label>
                    <input type="time" className="form-control" value={startTime} onChange={(e) => setStartTime(e.target.value)} required/>
                </div>

                <div className="mb-3">
                    <label>End Time</label>
                    <input type="time" className="form-control" value={endTime} onChange={(e) => setEndTime(e.target.value)} required/>
                </div>
                <button className="btn btn-primary">Create Slot</button>
            </form>

            {message && (
                <div className="alert alert-info mt-3">{message}</div>
            )}
            <hr />

            <button className="btn btn-success me-2" onClick={todayAppointments}>
                Today's Appointments
            </button>

            <hr />

            <h4>Search Appointments</h4>
            <input type="date"  className="form-control mb-3" value={date} onChange={(e) => setDate(e.target.value)}/>
            <button className="btn btn-primary mb-3" onClick={searchAppointments}>Search</button>

            <h4>Appointment List</h4>
            <div className="table-responsive">
            <table className="table table-bordered table-hover">

                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Patient</th>
                        <th>Illness</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>

                    {appointments.map((item) => (

                        <tr key={item._id}>

                            <td>{item.date}</td>

                            <td>
                                {item.startTime} - {item.endTime}
                            </td>

                            <td>
                                {item.patientId?.name || "-"}
                            </td>

                            <td>
                                {item.illness || "-"}
                            </td>

                            <td>{item.status}</td>

                        </tr>

                    ))}

                </tbody>

            </table>
</div>
        </div>

    );

}

export default Doctor;
