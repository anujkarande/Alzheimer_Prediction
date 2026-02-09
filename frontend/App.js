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
      const res = await axios.post(
        "http://127.0.0.1:5000/predict",
        formData
      );
      setResult(res.data.prediction);
    } catch (err) {
      alert("Prediction failed");
    }
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>🧠 Alzheimer’s Disease Prediction</h2>
      <input type="file" onChange={e => setImage(e.target.files[0])} />
      <br /><br />
      <button onClick={handleSubmit}>Predict</button>
      <h3>Result: {result}</h3>
    </div>
  );
}

export default App;
