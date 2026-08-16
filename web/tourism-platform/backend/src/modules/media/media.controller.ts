import type {RequestHandler} from 'express';
import path from 'node:path';
import fs from 'node:fs/promises';
import multer from 'multer';
import sharp from 'sharp';
import {env} from '../../app/config/env.js';
import {AppError} from '../../shared/errors/AppError.js';

const upload=multer({
 storage:multer.memoryStorage(),
 limits:{fileSize:env.MAX_UPLOAD_SIZE_BYTES},
 fileFilter:(_req,file,cb)=>{
   if(!file.mimetype.startsWith('image/')) return cb(new AppError('INVALID_FILE_TYPE','Only image files are allowed.',400));
   cb(null,true);
 }
});

export const uploadMiddleware=upload.single('file');

export const uploadImage:RequestHandler=async(req,res,next)=>{
 try{
   if(!req.auth)throw new AppError('UNAUTHORIZED','Authentication is required.',401);
   if(!req.file)throw new AppError('FILE_REQUIRED','An image file is required.',400);

   const ext='.webp';
   const filename=`${crypto.randomUUID()}${ext}`;
   const customerDir=path.resolve(env.UPLOAD_DIR,req.auth.customerId);
   await fs.mkdir(customerDir,{recursive:true});
   const output=path.join(customerDir,filename);

   const result=await sharp(req.file.buffer).rotate().resize({width:2400,withoutEnlargement:true}).webp({quality:82}).toFile(output);
   const url=`${env.PUBLIC_BASE_URL}/uploads/${encodeURIComponent(req.auth.customerId)}/${filename}`;

   res.status(201).json({
     id:filename,
     url,
     alt:'',
     width:result.width,
     height:result.height,
     mimeType:'image/webp',
     sizeBytes:result.size
   });
 }catch(e){next(e);}
};
