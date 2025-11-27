// Doctors.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import DoctorCard from '../components/DoctorCard';

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [newDoctor, setNewDoctor] = useState({
    name: '',
    specialty: '',
  });
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    axios
      .get('http://localhost:5000/doctors')
      .then((response) => setDoctors(response.data))
      .catch((error) =>
        console.error('Error fetching doctors:', error)
      );
  }, []);

  const handleAddDoctor = (e) => {
    e.preventDefault();
    axios
      .post('http://localhost:5000/doctors/add', newDoctor)
      .then((response) => {
        setDoctors([...doctors, response.data]);
        setNewDoctor({ name: '', specialty: '' });
      })
      .catch((error) =>
        console.error('Error adding doctor:', error)
      );
  };

  const handleUpdateDoctor = (id, e) => {
    e.preventDefault();
    axios
      .post(
        `http://localhost:5000/doctors/update/${id}`,
        selectedDoctor
      )
      .then((response) => {
        const updateDoc = { ...selectedDoctor, _id: id };
        setDoctors(
          doctors.map((doctor) =>
            doctor._id === id ? updateDoc : doctor
          )
        );
        setSelectedDoctor(null);
        setIsEditMode(false);
      })
      .catch((error) =>
        console.error('Error updating doctor:', error)
      );
  };

  const handleDeleteDoctor = (id) => {
    axios
      .delete(`http://localhost:5000/doctors/delete/${id}`)
      .then((response) => {
        setDoctors(
          doctors.filter((doctor) => doctor._id !== id)
        );
      })
      .catch((error) =>
        console.error('Error deleting doctor:', error)
      );
  };

  const handleEditDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setIsEditMode(true);
  };

  const currentFormValues = isEditMode
    ? selectedDoctor || { name: '', specialty: '' }
    : newDoctor;

  const handleChange = (field, value) => {
    if (isEditMode) {
      setSelectedDoctor({
        ...selectedDoctor,
        [field]: value,
      });
    } else {
      setNewDoctor({
        ...newDoctor,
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
            {isEditMode ? 'Edit Doctor' : 'Add New Doctor'}
          </h4>

          <form
            onSubmit={
              isEditMode
                ? (e) =>
                    handleUpdateDoctor(
                      selectedDoctor._id,
                      e
                    )
                : handleAddDoctor
            }
            className="space-y-4"
          >
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                value={currentFormValues.name || ''}
                onChange={(e) =>
                  handleChange('name', e.target.value)
                }
                required
              />
            </div>

            {/* Specialty */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Specialty
              </label>
              <input
                type="text"
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                value={currentFormValues.specialty || ''}
                onChange={(e) =>
                  handleChange('specialty', e.target.value)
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
                {isEditMode ? 'Update Doctor' : 'Add Doctor'}
              </button>

              {isEditMode && (
                <button
                  type="button"
                  onClick={() => {
                    setIsEditMode(false);
                    setSelectedDoctor(null);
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
            Doctors ({doctors.length})
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {doctors.map((doctor) => (
              <DoctorCard
                key={doctor._id}
                doctor={doctor}
                onEdit={handleEditDoctor}
                onDelete={handleDeleteDoctor}
              />
            ))}
            {doctors.length === 0 && (
              <p className="text-sm text-gray-500 col-span-full">
                No doctors found.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Doctors;
