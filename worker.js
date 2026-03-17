const Queue = require('bull');

const imageQueue = new Queue('image-processing', {
  redis: { port: 6379, host: '127.0.0.1' }
});

console.log(`Worker initialized. PID: ${process.pid}`);

imageQueue.process(async (job) => {
  const { imageName, filter } = job.data;
  
  console.log(`[PID ${process.pid}] Starting task: ${imageName} with filter ${filter}`);

  await new Promise((resolve) => setTimeout(resolve, 3000));

  console.log(`[PID ${process.pid}] Finished task: ${imageName}`);
  return { status: 'completed' };
});
