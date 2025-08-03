import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const doctors = [
  {
    id: 1,
    name: 'Dr. Aarti Sharma',
    specialization: 'Cardiologist',
    image: 'https://via.placeholder.com/150',
    available: true,
    slots: ['2025-08-05T10:00', '2025-08-05T12:00']
  },
  {
    id: 2,
    name: 'Dr. Rohit Mehta',
    specialization: 'Dermatologist',
    image: 'https://via.placeholder.com/150',
    available: false,
    slots: []
  }
];

app.get('/api/doctors', (_req, res) => {
  res.json(doctors);
});

app.get('/api/doctors/:id', (req, res) => {
  const doctor = doctors.find(d => d.id === parseInt(req.params.id));
  doctor ? res.json(doctor) : res.status(404).json({ error: 'Doctor not found' });
});

app.post('/api/appointments', (req, res) => {
  const { doctorId, name, email, datetime } = req.body;
  res.json({ success: true, message: `Appointment booked for ${name} with doctor ID ${doctorId} at ${datetime}` });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});