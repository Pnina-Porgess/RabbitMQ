const amqp = require('amqplib');

let sentCount = 0;
let receivedCount = 0;

async function consumerWithStats() {
  const conn = await amqp.connect('amqp://admin:admin123@localhost:5672');
  const ch = await conn.createChannel();
  const q = 'stats_queue';
  
  await ch.assertQueue(q);
  
  ch.consume(q, (msg) => {
    receivedCount++;
    console.log(`[Stats] Received: ${receivedCount} messages`);
  }, { noAck: true });
}

consumerWithStats();
