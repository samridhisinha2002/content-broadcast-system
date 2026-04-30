const express = require('express');
const app = express();

// Fake data (we are not using database to save time)
const contents = [
  {
    id: 1,
    teacherId: 1,
    subject: "maths",
    title: "Algebra",
    status: "approved",
    start_time: "2026-05-01T00:00:00",
    end_time: "2026-05-02T00:00:00",
    duration: 5
  },
  {
    id: 2,
    teacherId: 1,
    subject: "maths",
    title: "Geometry",
    status: "approved",
    start_time: "2026-05-01T00:00:00",
    end_time: "2026-05-02T00:00:00",
    duration: 5
  }
];

// API
app.get('/content/live/:teacherId', (req, res) => {
  const teacherId = parseInt(req.params.teacherId);
  const now = new Date();

  const valid = contents.filter(c =>
    c.teacherId === teacherId &&
    c.status === 'approved' &&
    new Date(c.start_time) <= now &&
    new Date(c.end_time) >= now
  );

  if (valid.length === 0) {
    return res.json({ message: "No content available" });
  }

  const totalDuration = valid.reduce((sum, c) => sum + c.duration, 0);
  const currentTime = Date.now() % (totalDuration * 60000);

  let accumulated = 0;

  for (let c of valid) {
    accumulated += c.duration * 60000;
    if (currentTime < accumulated) {
      return res.json(c);
    }
  }
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});