import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

function App() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    // Calling the Flask endpoint we just verified
    axios.get('http://127.0.0.1:5000/api/change-points')
      .then(res => setResults(res.data))
      .catch(err => console.error("Link to Backend Failed:", err));
  }, []);

  return (
    <div style={{ padding: '40px', textAlign: 'center', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      <h1>Birhan Energies | Event Impact Analysis</h1>
      <p>Quantifying price regime shifts using Bayesian Inference</p>
      
      <div style={{ width: '80%', margin: 'auto', background: 'white', padding: '20px', borderRadius: '15px' }}>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={results}>
            <XAxis dataKey="event" />
            <YAxis label={{ value: 'USD ($)', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="mu_before" fill="#8884d8" name="Price Before Event" />
            <Bar dataKey="mu_after" fill="#82ca9d" name="Price After Event" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default App;