import server from "./app.js"
import  connectToDatabase  from './config/database.js';

const startServer = async () => {
  await connectToDatabase(process.env.DB_URI);

 // await initializeAdmin();
  server.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
    console.log(`Server is running on ${process.env.BASE_URL}:${process.env.PORT}`);
  });
};

void startServer().catch((error: unknown) => {
  console.error('Failed to start server:', error);
  process.exitCode = 1;
});

