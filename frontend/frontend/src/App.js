import logo from "./alzheimer.png";
import React, { useState } from "react";
import axios from "axios";

function App() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState("");

  const handleSubmit = async () => {
    if (!image) {
      alert("Please upload an MRI image");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);

    try {
      const response = await axios.post("/predict", formData);
      setResult(response.data.prediction);
    } catch (error) {
      alert("Prediction failed");
    }
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "15px",
          marginBottom: "30px",
        }}
      >
        <img
          src={logo}
          alt="Alzheimer Logo"
          style={{ width: "60px", height: "60px" }}
        />
        <h2 style={{ margin: 0 }}>
          Alzheimer Prediction
        </h2>
      </div>

      <input
        type="file"
        accept=".jpg,.jpeg,.png"
        onChange={(e) => setImage(e.target.files[0])}
      />

      <br /><br />

      <button onClick={handleSubmit}>Predict</button>

      <h3>Result: {result}</h3>
    </div>
  );
}

export default App;
