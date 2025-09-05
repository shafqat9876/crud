import React from "react";
import axios from "axios";

const AssignButton = ({ id }) => {
  const handleAssign = async () => {
    try {
      const response = await axios.post(`https://68a1670a6f8c17b8f5d9bf48.mockapi.io/crud-youtube/${id}/assign`);
      console.log("Assign API response:", response);

      const data = response?.data;

      if (data) {
        if ('success' in data) {
          if (data.success) {
            alert("Assignment successful!");
          } else {
            alert("Assignment failed: " + (data.message || "Unknown reason"));
          }
        } else {
          alert("Assignment completed. Check console for full response.");
          console.log("Response data:", data);
        }
      } else {
        alert("No response from server.");
      }

    } catch (error) {
      console.error("Error during assignment:", error);
      alert("Error during assignment. Check console.");
    }
  };

  return <button className="btn btn-primary" onClick={handleAssign}>Assign</button>;
};

export default AssignButton;
