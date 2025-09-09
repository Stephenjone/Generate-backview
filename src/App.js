import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [generatedImage, setGeneratedImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedImage(file);
      setGeneratedImage(null);
      setError(null);
    } else {
      setError("Please upload a valid image file.");
    }
  };

  const handleUpload = async () => {
    if (!selectedImage) {
      setError("Please select an image first.");
      return;
    }

    setIsLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('shirtImage', selectedImage);

    try {
      const res = await axios.post('http://localhost:5000/api/generate-back', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (res.data.success) {
        setGeneratedImage(res.data.imageURL);
      } else {
        setError(res.data.message || "Failed to generate image.");
      }
    } catch (err) {
      console.error("Upload error:", err);
      setError(err.response?.data?.message || "Server error during image generation.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>AI Shirt Back View Generator</h1>

        <div className="input-section">
          <input type="file" accept="image/*" onChange={handleFileChange} />
          <button onClick={handleUpload} disabled={!selectedImage || isLoading}>
            {isLoading ? "Generating..." : "Generate Back View"}
          </button>
        </div>

        {error && <p className="error-message">{error}</p>}

        <div className="image-display-container">
          <div className="image-pair">
            {selectedImage && (
              <div className="image-card">
                <h2>Front View</h2>
                <img src={URL.createObjectURL(selectedImage)} alt="Front view" />
              </div>
            )}
            {generatedImage && (
              <div className="image-card">
                <h2>Generated Back View</h2>
                <img src={`http://localhost:5000${generatedImage}`} alt="Back view" />
              </div>
            )}
          </div>
        </div>
      </header>
    </div>
  );
}

export default App;