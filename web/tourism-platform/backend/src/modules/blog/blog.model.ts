import { Schema, model } from 'mongoose';
const media=new Schema({
  url:{type:String,required:true},alt:{type:String,default:''},width:Number,height:Number,mimeType:String,sizeBytes:Number
},{_id:true});
const schema=new Schema({
  customerId:{type:String,required:true,index:true},
  title:{type:String,required:true,trim:true},
  slug:{type:String,required:true,trim:true},
  category:{type:String,required:true},
  excerpt:{type:String,required:true},
  content:{type:String,required:true},
  heroImage:{type:media,default:()=>({url:'',alt:''})},
  status:{type:String,enum:['DRAFT','PUBLISHED'],default:'DRAFT',index:true},
  publishedAt:{type:Date}
},{timestamps:true});
schema.index({customerId:1,slug:1},{unique:true});
schema.index({customerId:1,status:1,updatedAt:-1});
export const BlogModel=model('Blog',schema);
