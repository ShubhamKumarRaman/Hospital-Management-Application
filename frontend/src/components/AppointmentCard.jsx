// src/components/AppointmentCard.js
import React from 'react';

const AppointmentCard = ({ appointment, onEdit, onDelete }) => {
  return (
    <div className="flex flex-col justify-between rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="space-y-1 text-sm">
        <p className="text-gray-800">
          <span className="font-semibold text-gray-700">Patient: </span>
          {appointment.patientName}
        </p>
        <p className="text-gray-800">
          <span className="font-semibold text-gray-700">Doctor: </span>
          {appointment.doctorName}
        </p>
        <p className="text-gray-600 text-xs">
          <span className="font-semibold text-gray-700">Date: </span>
          {new Date(appointment.date).toLocaleDateString()}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => onEdit(appointment)}
          className="inline-flex items-center rounded-md bg-blue-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(appointment._id)}
          className="inline-flex items-center rounded-md bg-red-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default AppointmentCard;
