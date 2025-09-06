import React from "react";

// Dummy Gantt chart placeholder
const GanttChart = ({ data }) => {
  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-200 min-h-[200px] flex flex-col items-center justify-center">
      <span className="text-gray-400">[Gantt Chart Visualization Placeholder]</span>
      {/*
        You can use a chart library like recharts, visx, or d3 to render a real Gantt chart here.
        Example: https://recharts.org/en-US/examples/BarChart
      */}
    </div>
  );
};

export default GanttChart;
