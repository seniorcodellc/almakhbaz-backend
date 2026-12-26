import express from 'express';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import path from 'path';
import { fileURLToPath } from 'node:url';
import ApiError from './shared/errors/apiError.js';
import i18nMiddleware from './presentation/middlewares/i18nMiddleware.js';
import { globalError } from './presentation/middlewares/errorMiddleware.js';
import bakeryTypeRouter from './infrastructure/database/bakeryTypes/router/bakeryTypeRouter.js';
import bakeryWorkerSpecialityRouter from './infrastructure/database/bakeryWorkerSpeciality/router/bakeryWorkerSpecialityRouter.js';
import governorateRouter from './infrastructure/database/governorates/router/governorateRouter.js';
import cityRouter from './infrastructure/database/cities/router/cityRouter.js';
import bakeryRouter from './infrastructure/database/bakeryOwnerAuth/router/bakeryRouter.js';
import bakeryWorkerRouter from './infrastructure/database/bakeryWorkerAuth/router/bakeryWorkerRouter.js';
const moduleDirectory = path.dirname(fileURLToPath(import.meta.url));
// Load environment variables before anything else that depends on them.
dotenv.config();

const server = express();
server.use(bodyParser.json());
server.use(bodyParser.urlencoded({ extended: true }));
server.use(i18nMiddleware); // Use the i18n middleware to handle language detection and translation
server.set('query parser', 'extended');
server.use('/uploads', express.static(path.join(moduleDirectory, '../public/images')));
server.use('/landing', express.static(path.join(moduleDirectory, '../public/landing')));
// -----------------------------------------------------------------------------
// Application routes
// -----------------------------------------------------------------------------
// Adjust this path if admin-panel is inside ~/htdocs/admin-panel or nested
// const adminBuildPath = '/home/masar/htdocs/admin-panel/build';// If admin-panel is inside the masar project folder, use:
// const adminBuildPath = path.resolve(moduleDirectory, '../admin-panel/build');

// 1. Serve static JS, CSS, images under /admin
// server.use('/admin', express.static(adminBuildPath));

// 2. Client-side routing fallback (SPA support)
// server.get(/^\/admin(\/.*)?$/, (req, res) => {
//   res.sendFile(path.join(adminBuildPath, 'index.html'));
// });

server.use("/api/v1/bakerytypes", bakeryTypeRouter);
server.use("/api/v1/bakeryworkerspecialities", bakeryWorkerSpecialityRouter);
server.use("/api/v1/governorates", governorateRouter);
server.use("/api/v1/cities", cityRouter);
server.use("/api/v1/auth/bakery",bakeryRouter); ;
server.use("/api/v1/auth/bakery-worker", bakeryWorkerRouter);
// -----------------------------------------------------------------------------
// Public landing page
// -----------------------------------------------------------------------------
server.get('/', (_req, res) => {
  console.log('Landing page accessed');
  res.status(200).json({ status: 'ok', service: 'almakhbaz' });
});

// -----------------------------------------------------------------------------
// Not-found handler
// -----------------------------------------------------------------------------
server.all(/.*/, (req, res, next) => {
  next(new ApiError(404, req.t('route_not_found', { ns: 'errors', route: req.originalUrl })));
});

// -----------------------------------------------------------------------------
// Global error middleware
// -----------------------------------------------------------------------------
server.use(globalError);

export default server;
