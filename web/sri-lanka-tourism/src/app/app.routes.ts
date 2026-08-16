import { Routes } from '@angular/router';
export const routes:Routes=[
{path:'',loadComponent:()=>import('./features/home/home.component').then(m=>m.HomeComponent),title:'Home',data:{description:'Premium private journeys across Sri Lanka — beaches, wildlife, heritage and tea country.'}},
{path:'destinations',loadComponent:()=>import('./features/destinations/destinations.component').then(m=>m.DestinationsComponent),title:'Destinations',data:{description:'Explore Sri Lanka destinations from Sigiriya and Ella to Galle, Yala and the hill country.'}},
{path:'destinations/:slug',loadComponent:()=>import('./features/destinations/detail/destination-detail.component').then(m=>m.DestinationDetailComponent)},
{path:'tours',loadComponent:()=>import('./features/tours/tours.component').then(m=>m.ToursComponent),title:'Journeys',data:{description:'Browse thoughtfully paced private Sri Lanka journeys for culture, wildlife, beaches and adventure.'}},
{path:'tours/:slug',loadComponent:()=>import('./features/tours/detail/tour-detail.component').then(m=>m.TourDetailComponent)},
{path:'blog',loadComponent:()=>import('./features/blog/blog.component').then(m=>m.BlogComponent),title:'Stories',data:{description:'Sri Lanka travel notes, planning guides, local context and responsible wildlife stories.'}},
{path:'blog/:slug',loadComponent:()=>import('./features/blog/detail/blog-detail.component').then(m=>m.BlogDetailComponent)},
{path:'about',loadComponent:()=>import('./features/about/about.component').then(m=>m.AboutComponent),title:'About',data:{description:'Meet the small Sri Lankan travel studio behind Serendipity and our approach to slower journeys.'}},
{path:'contact',loadComponent:()=>import('./features/contact/contact.component').then(m=>m.ContactComponent),title:'Contact',data:{description:'Tell Serendipity how you want to experience Sri Lanka and start planning a private journey.'}},
{path:'**',redirectTo:''}
];
