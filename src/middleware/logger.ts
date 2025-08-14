import morgan from 'morgan';
import { Express } from 'express';

export const setupLogger = (app: Express): void => {
  const format = process.env.NODE_ENV === 'production' 
    ? 'combined' 
    : 'dev';
    
  app.use(morgan(format));
};