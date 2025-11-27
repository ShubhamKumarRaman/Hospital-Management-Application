// src/components/Patients.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import PatientCard from '../components/PatientsCard';

const Patients = () => {
  const [patients, setPatients] = useState([]);
  const [newPatient, setNewPatient] = useState({
    name: '',
    age: '',
    gender: '',
  });
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    axios
      .get('http://localhost:5000/patients')
      .then((response) => setPatients(response.data))
      .catch((error) =>
        console.error('Error fetching patients:', error)
      );
  }, []);

  const handleAddPatient = (e) => {
    e.preventDefault();

    axios
      .post('http://localhost:5000/patients/add', newPatient)
      .then((response) => {
        setPatients([...patients, response.data]);
        setNewPatient({ name: '', age: '', gender: '' });
      })
      .catch((error) =>
        console.error('Error adding patient:', error)
      );
  };

  const handleUpdatePatient = (id, e) => {
    e.preventDefault();

    axios
      .post(
        `http://localhost:5000/patients/update/${id}`,
        selectedPatient
      )
      .then((response) => {
        const updatePat = { ...selectedPatient, _id: id };

        setPatients(
          patients.map((patient) =>
            patient._id === id ? updatePat : patient
          )
        );

        setSelectedPatient(null);
        setIsEditMode(false);
      })
      .catch((error) =>
        console.error('Error updating patient:', error)
      );
  };

  const handleDeletePatient = (id) => {
    axios
      .delete(
        `http://localhost:5000/patients/delete/${id}`
      )
      .then((response) => {
        setSelectedPatient(null);
        setPatients(
          patients.filter((patient) => patient._id !== id)
        );
      })
      .catch((error) =>
        console.error('Error deleting patient:', error)
      );
  };

  const handleEditPatient = (patient) => {
    setSelectedPatient(patient);
    setIsEditMode(true);
  };

  const currentFormValues = isEditMode
    ? selectedPatient || { name: '', age: '', gender: '' }
    : newPatient;

  const handleChange = (field, value) => {
    if (isEditMode) {
      setSelectedPatient({
        ...selectedPatient,
        [field]: value,
      });
    } else {
      setNewPatient({
        ...newPatient,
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
            {isEditMode ? 'Edit Patient' : 'Add New Patient'}
          </h4>

          <form
            onSubmit={
              isEditMode
                ? (e) =>
                    handleUpdatePatient(
                      selectedPatient._id,
                      e
                    )
                : handleAddPatient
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

            {/* Age */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Age
              </label>
              <input
                type="number"
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                value={currentFormValues.age || ''}
                onChange={(e) =>
                  handleChange('age', e.target.value)
                }
                required
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Gender
              </label>
              <input
                type="text"
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                value={currentFormValues.gender || ''}
                onChange={(e) =>
                  handleChange('gender', e.target.value)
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
                {isEditMode ? 'Update Patient' : 'Add Patient'}
              </button>

              {isEditMode && (
                <button
                  type="button"
                  onClick={() => {
                    setIsEditMode(false);
                    setSelectedPatient(null);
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
          <h3 className="text-lg font-semibold mb-4 text-gray-800 text-center md:text-left">
            Patients ({patients.length})
          </h3>

          <div className="grid gap-4 md:grid-cols-2">
            {patients.map((patient) => (
              <PatientCard
                key={patient._id}
                patient={patient}
                onEdit={handleEditPatient}
                onDelete={handleDeletePatient}
              />
            ))}
            {patients.length === 0 && (
              <p className="text-sm text-gray-500 col-span-full text-center">
                No patients found.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Patients;
