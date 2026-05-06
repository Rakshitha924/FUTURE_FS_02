import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [leads, setLeads] = useState([]);

  const [form, setForm] = useState({
    name: '',
    email: '',
    source: '',
    status: 'New',
    notes: ''
  });

  const fetchLeads = async () => {
    const res = await axios.get('http://localhost:5000/leads');
    setLeads(res.data);
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addLead = async () => {
    await axios.post('http://localhost:5000/leads', form);

    setForm({
      name: '',
      email: '',
      source: '',
      status: 'New',
      notes: ''
    });

    fetchLeads();
  };

  return (
    <div className="container">
      <h1>Mini CRM</h1>

      <div className="form">
        <input
          name="name"
          placeholder="Client Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="source"
          placeholder="Source"
          value={form.source}
          onChange={handleChange}
        />

        <textarea
          name="notes"
          placeholder="Notes"
          value={form.notes}
          onChange={handleChange}
        />

        <button onClick={addLead}>Add Lead</button>
      </div>

      <div className="lead-list">
  {leads.map((lead) => (
    <div key={lead._id} className="card">
      <h2>{lead.name}</h2>

      <p>
        <strong>Email:</strong> {lead.email}
      </p>

      <p>
        <strong>Source:</strong> {lead.source}
      </p>

      <p>
        <strong>Status:</strong>
        <span className="status"> {lead.status}</span>
      </p>

      <p>
        <strong>Notes:</strong> {lead.notes}
      </p>
    </div>
  ))}
</div>
    </div>
  );
}

export default App;