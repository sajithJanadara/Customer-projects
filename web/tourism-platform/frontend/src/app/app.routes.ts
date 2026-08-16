import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { PublicLayoutComponent } from './core/layout/public-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent),
        title: 'Home',
        data: {
          description: 'Premium private journeys across Sri Lanka — beaches, wildlife, heritage and tea country.'
        }
      },
      {
        path: 'destinations',
        loadComponent: () => import('./features/destinations/destinations.component').then(m => m.DestinationsComponent),
        title: 'Destinations'
      },
      {
        path: 'destinations/:slug',
        loadComponent: () => import('./features/destinations/detail/destination-detail.component').then(m => m.DestinationDetailComponent)
      },
      {
        path: 'tours',
        loadComponent: () => import('./features/tours/tours.component').then(m => m.ToursComponent),
        title: 'Journeys'
      },
      {
        path: 'tours/:slug',
        loadComponent: () => import('./features/tours/detail/tour-detail.component').then(m => m.TourDetailComponent)
      },
      {
        path: 'blog',
        loadComponent: () => import('./features/blog/blog.component').then(m => m.BlogComponent),
        title: 'Stories'
      },
      {
        path: 'blog/:slug',
        loadComponent: () => import('./features/blog/detail/blog-detail.component').then(m => m.BlogDetailComponent)
      },
      {
        path: 'about',
        loadComponent: () => import('./features/about/about.component').then(m => m.AboutComponent),
        title: 'About'
      },
      {
        path: 'contact',
        loadComponent: () => import('./features/contact/contact.component').then(m => m.ContactComponent),
        title: 'Contact'
      }
    ]
  },

  {
    path: 'admin/login',
    loadComponent: () => import('./features/admin/login/admin-login.component').then(m => m.AdminLoginComponent),
    title: 'Admin Login'
  },

  {
    path: 'admin',
    canActivate: [authGuard, roleGuard(['ADMIN', 'EDITOR'])],
    loadComponent: () => import('./features/admin/layout/admin-layout.component').then(m => m.AdminLayoutComponent),
    children: [
      {
        path: '',
        loadComponent: () => import('./features/admin/dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent),
        title: 'Admin Dashboard'
      },
      {
        path: 'tours',
        loadComponent: () => import('./features/admin/tours/admin-tour-list.component').then(m => m.AdminTourListComponent)
      },
      {
        path: 'tours/new',
        loadComponent: () => import('./features/admin/tours/admin-tour-editor.component').then(m => m.AdminTourEditorComponent)
      },
      {
        path: 'tours/:id/edit',
        loadComponent: () => import('./features/admin/tours/admin-tour-editor.component').then(m => m.AdminTourEditorComponent)
      },
      {
        path: 'destinations',
        loadComponent: () => import('./features/admin/destinations/admin-destination-list.component').then(m => m.AdminDestinationListComponent)
      },
      {
        path: 'destinations/new',
        loadComponent: () => import('./features/admin/destinations/admin-destination-editor.component').then(m => m.AdminDestinationEditorComponent)
      },
      {
        path: 'destinations/:id/edit',
        loadComponent: () => import('./features/admin/destinations/admin-destination-editor.component').then(m => m.AdminDestinationEditorComponent)
      },
      {
        path: 'blog',
        loadComponent: () => import('./features/admin/blog/admin-blog-list.component').then(m => m.AdminBlogListComponent)
      },
      {
        path: 'blog/new',
        loadComponent: () => import('./features/admin/blog/admin-blog-editor.component').then(m => m.AdminBlogEditorComponent)
      },
      {
        path: 'blog/:id/edit',
        loadComponent: () => import('./features/admin/blog/admin-blog-editor.component').then(m => m.AdminBlogEditorComponent)
      },
      {
        path: 'enquiries',
        loadComponent: () => import('./features/admin/enquiries/admin-enquiries.component').then(m => m.AdminEnquiriesComponent)
      },
      {
        path: 'media',
        loadComponent: () => import('./features/admin/media/admin-media.component').then(m => m.AdminMediaComponent)
      }
    ]
  },

  { path: '**', redirectTo: '' }
];
