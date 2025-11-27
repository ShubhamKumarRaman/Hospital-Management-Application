// src/components/PatientCard.js
import React from 'react';

const PatientCard = ({ patient, onEdit, onDelete }) => {
  return (
    <div className="flex flex-col justify-between rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="space-y-1 text-sm">
        <h4 className="font-semibold text-gray-800 text-base">
          {patient.name}
        </h4>
        <p className="text-gray-800">
          <span className="font-medium text-gray-700">Age: </span>
          {patient.age}
        </p>
        <p className="text-gray-800">
          <span className="font-medium text-gray-700">Gender: </span>
          {patient.gender}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => onEdit(patient)}
          className="inline-flex items-center rounded-md bg-blue-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(patient._id)}
          className="inline-flex items-center rounded-md bg-red-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default PatientCard;
