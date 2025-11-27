// Appointments.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AppointmentCard from '../components/AppointmentCard';

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [newAppointment, setNewAppointment] = useState({
    patientName: '',
    doctorName: '',
    date: '',
  });
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    axios
      .get('http://localhost:5000/appointments')
      .then((response) => setAppointments(response.data))
      .catch((error) =>
        console.error('Error fetching appointments:', error)
      );
  }, []);

  const handleAddAppointment = (e) => {
    e.preventDefault();

    axios
      .post('http://localhost:5000/appointments/add', newAppointment)
      .then((response) => {
        setAppointments([...appointments, response.data]);
        setNewAppointment({
          patientName: '',
          doctorName: '',
          date: '',
        });
      })
      .catch((error) =>
        console.error('Error adding appointment:', error)
      );
  };

  const handleUpdateAppointment = (id, e) => {
    e.preventDefault();
    axios
      .post(
        `http://localhost:5000/appointments/update/${id}`,
        selectedAppointment
      )
      .then((response) => {
        const updateApp = { ...selectedAppointment, _id: id };
        setAppointments(
          appointments.map((appointment) =>
            appointment._id === id ? updateApp : appointment
          )
        );
        setSelectedAppointment(null);
        setIsEditMode(false);
      })
      .catch((error) =>
        console.error('Error updating appointment:', error)
      );
  };

  const handleDeleteAppointment = (id) => {
    axios
      .delete(
        `http://localhost:5000/appointments/delete/${id}`
      )
      .then((response) => {
        setAppointments(
          appointments.filter(
            (appointment) => appointment._id !== id
          )
        );
      })
      .catch((error) =>
        console.error('Error deleting appointment:', error)
      );
  };

  const handleEditAppointment = (appointment) => {
    setSelectedAppointment(appointment);
    setIsEditMode(true);
  };

  const currentFormValues = isEditMode
    ? selectedAppointment || { patientName: '', doctorName: '', date: '' }
    : newAppointment;

  const handleChange = (field, value) => {
    if (isEditMode) {
      setSelectedAppointment({
        ...selectedAppointment,
        [field]: value,
      });
    } else {
      setNewAppointment({
        ...newAppointment,
        [field]: value,
      });
    }
  };

  return (
    <div className="w-full flex flex-col md:flex-row gap-6">
      {/* Left: Form */}
      <div className="w-full md:w-1/3">
        <div className="bg-white shadow-md rounded-lg p-6">
          <h4 className="text-lg font-semibold mb-4 text-gray-800">
            {isEditMode
              ? 'Edit Appointment'
              : 'Add New Appointment'}
          </h4>

          <form
            className="space-y-4"
            onSubmit={
              isEditMode
                ? (e) =>
                    handleUpdateAppointment(
                      selectedAppointment._id,
                      e
                    )
                : handleAddAppointment
            }
          >
            {/* Patient Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Patient Name
              </label>
              <input
                type="text"
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                value={currentFormValues.patientName || ''}
                onChange={(e) =>
                  handleChange('patientName', e.target.value)
                }
                required
              />
            </div>

            {/* Doctor Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Doctor Name
              </label>
              <input
                type="text"
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                value={currentFormValues.doctorName || ''}
                onChange={(e) =>
                  handleChange('doctorName', e.target.value)
                }
                required
              />
            </div>

            {/* Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date
              </label>
              <input
                type="date"
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                value={currentFormValues.date || ''}
                onChange={(e) =>
                  handleChange('date', e.target.value)
                }
                required
              />
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                className="inline-flex items-center px-4 py-2 rounded-md bg-green-600 text-white text-sm font-medium hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                {isEditMode
                  ? 'Update Appointment'
                  : 'Add Appointment'}
              </button>

              {isEditMode && (
                <button
                  type="button"
                  onClick={() => {
                    setIsEditMode(false);
                    setSelectedAppointment(null);
                  }}
                  className="inline-flex items-center px-3 py-2 rounded-md bg-gray-200 text-gray-800 text-xs font-medium hover:bg-gray-300"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Right: List */}
      <div className="w-full md:w-2/3">
        <div className="bg-white shadow-md rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">
            Appointments ({appointments.length})
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {appointments.map((appointment) => (
              <AppointmentCard
                key={appointment._id}
                appointment={appointment}
                onEdit={handleEditAppointment}
                onDelete={handleDeleteAppointment}
              />
            ))}
            {appointments.length === 0 && (
              <p className="text-sm text-gray-500 col-span-full">
                No appointments found.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Appointments;
