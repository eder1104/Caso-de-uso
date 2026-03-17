const express = require('express');
const Queue = require('bull');

const imageQueue = new Queue('image-processing', {
  redis: { port: 6379, host: '127.0.0.1' }
});

const app = express();
app.use(express.json());

app.post('/process', async (req, res) => {
  const { imageName, filter } = req.body;

  if (!imageName || !filter) {
    return res.status(400).json({ error: 'Missing parameters' });
  }

  const job = await imageQueue.add({ imageName, filter });

  res.status(202).json({
    message: 'Processing started',
    jobId: job.id
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Orchestrator running on http://localhost:${PORT}`);
});
