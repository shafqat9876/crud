import axios from "axios";

const handleAssign = async (productId, salesmanId, quantity, resetForm) => {
  try {
    const response = await axios.post("https://your-api/assign", {
      productId,
      salesmanId,
      quantity,
    });

    const data = response?.data;
    console.log("API response:", data);

    // ✅ Ab sirf check karo agar data exist karta hai
    if (data) {
      alert("Assignment successful ✅");
      if (resetForm) resetForm();
    } else {
      alert("Assignment failed ❌");
    }
  } catch (error) {
    console.error("Error during assignment:", error?.response || error);
    alert("Error during assignment. Check console for details.");
  }
};

export default handleAssign;
