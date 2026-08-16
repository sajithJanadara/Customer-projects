export interface Destination { slug:string; name:string; region:'Hill Country'|'South Coast'|'Cultural Triangle'|'Wildlife'|'East Coast'; teaser:string; description:string; image:string; gallery:string[]; thingsToDo:string[]; bestTime:string; nearby:string[]; }
export interface Tour { slug:string; title:string; type:'Adventure'|'Cultural'|'Beach'|'Wildlife'|'Family'|'Honeymoon'|'Luxury'|'Wellness'|'Custom'; duration:string; days:number; price:number; image:string; summary:string; highlights:string[]; itinerary:{day:string;title:string;description:string}[]; includes:string[]; excludes:string[]; }
export interface Testimonial { name:string; country:string; quote:string; image:string; }
export interface BlogPost { slug:string; title:string; category:string; date:string; readTime:string; excerpt:string; image:string; content:string[]; }
export interface Hotel { name:string; location:string; image:string; price:string; }
