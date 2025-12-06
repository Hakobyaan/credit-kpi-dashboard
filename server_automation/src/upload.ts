/* eslint-disable no-console */
import { NextFunction } from 'express';
import multer, { diskStorage } from 'multer';
import path from 'path';
import { MutatedRequest, MutatedResponse } from './types/module';
import { Utility } from './types/request';

const storage = diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, path.join(__dirname, './store'));
  },
  filename: (_req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

export const upload = multer({ 
  storage,
  limits: {
    fileSize: 2147483648 
  }
});

export const handleFileUpload = upload.single('file');
export const processFormData = (req: MutatedRequest, res: MutatedResponse, _next: NextFunction): Utility => {

  if (!req.file) {
    res.status(400).send('No file uploaded.'); throw new Error('No file uploaded.');
  }
  const file = req.file;
  req.body = {
    filename: file.filename!,
    originalname: file.originalname,
    mimetype: file.mimetype,
    size: file.size
  };
};