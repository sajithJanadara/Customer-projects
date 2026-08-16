import {Schema,model} from 'mongoose';
const schema=new Schema({
 customerId:{type:String,required:true,index:true},
 name:{type:String,required:true,trim:true},
 email:{type:String,required:true,lowercase:true,trim:true},
 phone:{type:String,trim:true},
 travelType:{type:String},
 message:{type:String,required:true},
 preferredStartDate:{type:Date},
 preferredEndDate:{type:Date},
 travellers:{type:Number,min:1},
 status:{type:String,enum:['NEW','IN_PROGRESS','CONTACTED','CLOSED'],default:'NEW',index:true}
},{timestamps:true});
schema.index({customerId:1,status:1,createdAt:-1});
export const EnquiryModel=model('Enquiry',schema);
