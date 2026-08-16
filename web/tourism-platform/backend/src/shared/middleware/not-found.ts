import type { RequestHandler } from 'express';

export const notFound: RequestHandler = (req, res) => {
  res.status(404).json({
    code: 'NOT_FOUND',
    message: `Route ${req.method} ${req.path} was not found`,
    timestamp: new Date().toISOString(),
    traceId: req.id
  });
};
