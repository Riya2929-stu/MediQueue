import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory data store for practitioners (Doctors)
let practitioners = [
  { id: 'dr-1', name: 'Dr. Arvind Sharma', specialization: 'Cardiology', exp: '15+ Yrs', rating: 4.9, fee: 1200, patients: '2k+' },
  { id: 'dr-2', name: 'Dr. Meera Iyer', specialization: 'Cardiology', exp: '12+ Yrs', rating: 4.8, fee: 1500, patients: '1.5k+' },
  { id: 'dr-3', name: 'Dr. Sarah Varma', specialization: 'Pediatrics', exp: '10+ Yrs', rating: 4.7, fee: 1000, patients: '1.8k+' },
  { id: 'dr-4', name: 'Dr. Amit Shah', specialization: 'Orthopedics', exp: '8+ Yrs', rating: 4.6, fee: 1100, patients: '1.2k+' },
  { id: 'dr-5', name: 'Dr. Priya Rai', specialization: 'Dermatology', exp: '9+ Yrs', rating: 4.8, fee: 1300, patients: '1.4k+' }
];

// In-memory data store for patients queue (pre-populated with mockups from imagery for high fidelity)
let initialQueue = [
  {
    id: 'token-42',
    tokenNumber: '42',
    name: 'Mrs. Kamala Sharma',
    age: '62',
    problem: 'Cardiology',
    doctorName: 'Dr. Arvind Sharma',
    reason: 'Persistent palpitations and shortness of breath during morning walks.',
    status: 'In Session', // In Session, Waiting, Emergency, Completed, Skipped
    bloodGroup: 'O+',
    priority: 'Normal',
    timeSlot: '02:30 PM',
    waitMinutes: 0,
    registeredAt: new Date(Date.now() - 60000 * 30).toISOString(),
    isEmergency: false
  },
  {
    id: 'token-emg-41',
    tokenNumber: 'EMG',
    name: 'Ravi Kumar',
    age: '45',
    problem: 'Cardiology',
    doctorName: 'Dr. Arvind Sharma',
    reason: 'Chest Pain (Incoming)',
    status: 'Emergency',
    bloodGroup: 'B+',
    priority: 'Emergency',
    timeSlot: 'Immediate',
    waitMinutes: 3,
    registeredAt: new Date().toISOString(),
    isEmergency: true
  },
  {
    id: 'token-43',
    tokenNumber: '43',
    name: 'Priya Das',
    age: '28',
    problem: 'Cardiology',
    doctorName: 'Dr. Arvind Sharma',
    reason: 'Follow-up check',
    status: 'Waiting',
    bloodGroup: 'A-',
    priority: 'Normal',
    timeSlot: '10:00 AM',
    waitMinutes: 15,
    registeredAt: new Date(Date.now() - 60000 * 15).toISOString(),
    isEmergency: false
  },
  {
    id: 'token-44',
    tokenNumber: '44',
    name: 'Anish Kapoor',
    age: '35',
    problem: 'Cardiology',
    doctorName: 'Dr. Arvind Sharma',
    reason: 'Lab results review',
    status: 'Waiting',
    bloodGroup: 'O-',
    priority: 'Normal',
    timeSlot: '11:00 AM',
    waitMinutes: 28,
    registeredAt: new Date(Date.now() - 60000 * 5).toISOString(),
    isEmergency: false
  },
  {
    id: 'token-45',
    tokenNumber: '45',
    name: 'Arjun Mehta',
    age: '38',
    problem: 'Cardiology',
    doctorName: 'Dr. Arvind Sharma',
    reason: 'Routine checkup for heart rate monitor setup',
    status: 'Waiting',
    bloodGroup: 'AB+',
    priority: 'Normal',
    timeSlot: '02:30 PM',
    waitMinutes: 42,
    registeredAt: new Date().toISOString(),
    isEmergency: false
  },
  {
    id: 'token-46',
    tokenNumber: '46',
    name: 'Sanya Verma',
    age: '31',
    problem: 'General Medicine',
    doctorName: 'Dr. Meera Iyer',
    reason: 'Consultation',
    status: 'Waiting',
    bloodGroup: 'A+',
    priority: 'Normal',
    timeSlot: '03:15 PM',
    waitMinutes: 52,
    registeredAt: new Date().toISOString(),
    isEmergency: false
  },
  {
    id: 'token-47',
    tokenNumber: '47',
    name: 'Vikram Singh',
    age: '52',
    problem: 'Orthopedics',
    doctorName: 'Dr. Amit Shah',
    reason: 'New Appointment - Knee joint stiffness',
    status: 'Waiting',
    bloodGroup: 'B-',
    priority: 'Normal',
    timeSlot: '14:45',
    waitMinutes: 62,
    registeredAt: new Date().toISOString(),
    isEmergency: false
  }
];

let patientsQueue = [...initialQueue];
let tokenCounter = 48; // Next generated token
let queuePaused = false;

// Helper to recalculate waiting times
// Emergency gets top priority, Normal gets served sequentially
function updateWaitingTimes() {
  let waitingCounter = 0;
  
  // First, find the active patient (In Session)
  // Let's assume the session patient has 0 mins wait.
  // Others are calculated based on list order.
  // 10 minutes allocated per normal patient. Normal formula: 10 * order
  let activeIndex = patientsQueue.findIndex(p => p.status === 'In Session');
  
  // Re-order calculation
  let waitingPatients = patientsQueue.filter(p => p.status === 'Waiting');
  let emergencyPatients = patientsQueue.filter(p => p.status === 'Emergency');
  
  // Let's assign dynamic ETA
  // Emergency usually has 3-5m ETA
  emergencyPatients.forEach((p, idx) => {
    p.waitMinutes = 3 + idx * 5;
  });
  
  // Ordinary waiting list
  let baseWait = 10;
  waitingPatients.forEach((p, idx) => {
    // If there is an active session, waiting position starts after them
    p.waitMinutes = baseWait + (idx * 10);
  });
}

// REST API Endpoints

// GET /api/practitioners -> return all available doctors
app.get('/api/practitioners', (req, res) => {
  res.json(practitioners);
});

// POST /api/practitioners -> onboard new doctor
app.post('/api/practitioners', (req, res) => {
  const { name, specialization, exp, rating, fee, patients } = req.body;
  if (!name || !specialization) {
    return res.status(400).json({ error: 'Name and specialization are required' });
  }
  const newDoc = {
    id: `dr-${Date.now()}`,
    name,
    specialization,
    exp: exp || '1 Yr Exp',
    rating: parseFloat(rating) || 4.5,
    fee: parseInt(fee) || 500,
    patients: patients || '0'
  };
  practitioners.push(newDoc);
  res.status(201).json(newDoc);
});

// GET /api/queue -> Return all patients in the queue
app.get('/api/queue', (req, res) => {
  res.json({
    patients: patientsQueue,
    isPaused: queuePaused,
    stats: {
      totalSeenToday: patientsQueue.filter(p => p.status === 'Completed').length + 14, // adding base of 14
      remainingCount: patientsQueue.filter(p => p.status === 'Waiting' || p.status === 'Emergency').length,
      averageSessionTime: 12
    }
  });
});

// POST /api/register -> Register a patient / Book consultation
app.post('/api/register', (req, res) => {
  const { name, age, problem, doctorName, reason, priority, timeSlot, bloodGroup } = req.body;

  if (!name || !age || !problem) {
    return res.status(400).json({ error: 'Name, age, and problem are required fields' });
  }

  const isEmergency = priority === 'Emergency';
  let assignedToken;
  
  if (isEmergency) {
    assignedToken = 'EMG-' + Math.floor(100 + Math.random() * 900);
  } else {
    assignedToken = String(tokenCounter);
    tokenCounter++;
  }

  // Find dynamic waiting time
  // Calculate based on current waiting patients
  const currentWaitingCount = patientsQueue.filter(p => p.status === 'Waiting').length;
  const computedWait = isEmergency ? 5 : 10 + (currentWaitingCount * 10);

  const newPatient = {
    id: `token-${Date.now()}`,
    tokenNumber: assignedToken,
    name,
    age: String(age),
    problem,
    doctorName: doctorName || 'Dr. Arvind Sharma',
    reason: reason || `Appointment for ${problem}`,
    status: isEmergency ? 'Emergency' : 'Waiting',
    bloodGroup: bloodGroup || 'O+',
    priority: priority || 'Normal',
    timeSlot: timeSlot || '02:30 PM',
    waitMinutes: computedWait,
    registeredAt: new Date().toISOString(),
    isEmergency: isEmergency
  };

  // If emergency, put near front (after active session if any)
  if (isEmergency) {
    const activeIndex = patientsQueue.findIndex(p => p.status === 'In Session');
    if (activeIndex !== -1) {
      patientsQueue.splice(activeIndex + 1, 0, newPatient);
    } else {
      patientsQueue.unshift(newPatient);
    }
  } else {
    patientsQueue.push(newPatient);
  }

  updateWaitingTimes();
  res.status(201).json(newPatient);
});

// GET /api/token/:id -> Return token details (lookup by ID or tokenNumber)
app.get('/api/token/:id', (req, res) => {
  const token = patientsQueue.find(p => p.id === req.params.id || p.tokenNumber === req.params.id);
  if (!token) {
    return res.status(404).json({ error: 'Token details not found' });
  }
  res.json(token);
});

// POST /api/queue/complete -> Mark a patient as completed
app.post('/api/queue/complete/:id', (req, res) => {
  const patient = patientsQueue.find(p => p.id === req.params.id);
  if (!patient) {
    return res.status(404).json({ error: 'Patient not found' });
  }
  patient.status = 'Completed';
  updateWaitingTimes();
  res.json({ success: true, patient });
});

// POST /api/queue/skip -> Skip a patient
app.post('/api/queue/skip/:id', (req, res) => {
  const patient = patientsQueue.find(p => p.id === req.params.id);
  if (!patient) {
    return res.status(404).json({ error: 'Patient not found' });
  }
  patient.status = 'Skipped';
  updateWaitingTimes();
  res.json({ success: true, patient });
});

// POST /api/queue/pause -> Toggle queue pause
app.post('/api/queue/pause', (req, res) => {
  queuePaused = !queuePaused;
  res.json({ success: true, isPaused: queuePaused });
});

// POST /api/queue/call-next -> Call next patient (advances queue)
app.post('/api/queue/call-next', (req, res) => {
  // First, find the current 'In Session' patient and mark them Completed
  const currentActiveIdx = patientsQueue.findIndex(p => p.status === 'In Session');
  if (currentActiveIdx !== -1) {
    patientsQueue[currentActiveIdx].status = 'Completed';
  }

  // Next, look for Emergency patients first, then standard Waiting patients
  let nextPatientIdx = patientsQueue.findIndex(p => p.status === 'Emergency');
  
  if (nextPatientIdx === -1) {
    nextPatientIdx = patientsQueue.findIndex(p => p.status === 'Waiting');
  }

  if (nextPatientIdx !== -1) {
    patientsQueue[nextPatientIdx].status = 'In Session';
    patientsQueue[nextPatientIdx].waitMinutes = 0;
    updateWaitingTimes();
    res.json({ success: true, nextPatient: patientsQueue[nextPatientIdx] });
  } else {
    res.json({ success: true, message: 'No more patients waiting in queue' });
  }
});

// POST /api/queue/reset -> Restore full mock list for testing/viewing demos easily
app.post('/api/queue/reset', (req, res) => {
  patientsQueue = [...initialQueue];
  tokenCounter = 48;
  queuePaused = false;
  res.json({ success: true, queue: patientsQueue });
});

// Vite Middleware integrated for Development, Static Serving in Production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Mediqueue server running on http://localhost:${PORT}`);
  });
}

startServer();
