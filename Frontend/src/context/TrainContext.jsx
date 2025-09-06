import React, { createContext, useContext, useState } from "react";

const TrainContext = createContext();

export const useTrainContext = () => useContext(TrainContext);

export const TrainProvider = ({ children }) => {
  const [trains, setTrains] = useState([]);

  // Example: add, update, remove train logic can go here
  const addTrain = (train) => setTrains((prev) => [...prev, train]);
  const updateTrain = (id, updates) =>
    setTrains((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
  const removeTrain = (id) =>
    setTrains((prev) => prev.filter((t) => t.id !== id));

  return (
    <TrainContext.Provider value={{ trains, setTrains, addTrain, updateTrain, removeTrain }}>
      {children}
    </TrainContext.Provider>
  );
};
