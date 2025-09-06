import React from "react";

const TrainCard = ({ train }) => {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col gap-2 border border-gray-200">
      <div className="flex justify-between items-center">
        <span className="font-semibold text-lg">{train.name}</span>
        <span className={`text-xs px-2 py-1 rounded ${train.status === "On Time" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
          {train.status}
        </span>
      </div>
      <div className="text-gray-600 text-sm">From: {train.origin} → To: {train.destination}</div>
      <div className="text-gray-500 text-xs">ETA: {train.eta}</div>
    </div>
  );
};

export default TrainCard;
