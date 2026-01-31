const express = require('express');
const app = express();

app.use(express.json());

let notifications = [];

// Send notification
app.post('/notify', (req, res) => {
  const notification = {
    id: notifications.length + 1,
    appointmentId: req.body.appointmentId,
    patientEmail: req.body.patientEmail,
    message: req.body.message,
    type: req.body.type,
    sentAt: new Date()
  };

  notifications.push(notification);

  console.log("Notification:", notification);

  res.status(201).json(notification);
});

// Get all notifications
app.get('/notifications', (req, res) => {
  res.json(notifications);
});

// Health check
app.get('/health', (req, res) => {
  res.send("Notification Service is running");
});

app.listen(3003, () => {
  console.log("Notification Service running on port 3003");
});
