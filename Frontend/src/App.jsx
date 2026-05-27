import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
        setPrompt(event.target.value);
    }

  async function generateResponse() {
    setLoading(true);
    const res = await axios.post('http://localhost:8000/generate', {
      prompt: prompt})
      setResponse(res.data.response)
      setLoading(false);
  }
    

  return (
    <div className="container">
      <h1>AI Full Stack Project</h1>

      <textarea
        placeholder="Enter your prompt here..."
        value={prompt}
        onChange={handleChange}
      />

      <br /><br />

      <button onClick={generateResponse}>{loading ? "Generating..." : "Generate"}</button>

      <div>
        <h2>AI Response</h2>
        <p>{response || "Response goes here"}</p>
      </div>
    </div>
  );
}

export default App;