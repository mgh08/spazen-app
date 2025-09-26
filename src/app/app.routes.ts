import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard, clientGuard, therapistGuard } from './core/guards/role.guard';
import { purchasedPhotoGuard } from './core/guards/purchased-photo.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home.page').then(m => m.HomePage)
  },
  {
    path: 'auth',
    children: [
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
      },
      {
        path: 'login',
        loadComponent: () => import('./features/auth/login/login.page').then(m => m.LoginPage)
      },
      {
        path: 'register',
        loadComponent: () => import('./features/auth/register/register.page').then(m => m.RegisterPage)
      },
      {
        path: 'forgot-password',
        loadComponent: () => import('./features/auth/forgot-password/forgot-password.page').then(m => m.ForgotPasswordPage)
      },
      {
        path: 'reset-password',
        loadComponent: () => import('./features/auth/reset-password/reset-password.page').then(m => m.ResetPasswordPage)
      }
    ]
  },
  {
    path: 'catalog',
    children: [
      {
        path: '',
        loadComponent: () => import('./features/catalog/catalog.page').then(m => m.CatalogPage)
      },
      {
        path: ':id',
        loadComponent: () => import('./features/catalog/service-detail/service-detail.page').then(m => m.ServiceDetailPage)
      }
    ]
  },
  {
    path: 'photos',
    children: [
      {
        path: '',
        loadComponent: () => import('./features/photos/photos.page').then(m => m.PhotosPage)
      },
      {
        path: ':id',
        loadComponent: () => import('./features/photos/photo-detail/photo-detail.page').then(m => m.PhotoDetailPage)
      },
      {
        path: ':id/view',
        loadComponent: () => import('./features/photos/photo-viewer/photo-viewer.page').then(m => m.PhotoViewerPage),
        canActivate: [purchasedPhotoGuard]
      }
    ]
  },
  {
    path: 'agenda',
    // canActivate: [authGuard, clientGuard], // Temporalmente deshabilitado para desarrollo
    children: [
      {
        path: '',
        loadComponent: () => import('./features/agenda/agenda.page').then(m => m.AgendaPage)
      },
      {
        path: 'book-appointment',
        loadComponent: () => import('./features/agenda/book-appointment/book-appointment.page').then(m => m.BookAppointmentPage)
      },
      {
        path: 'booking-detail/:id',
        loadComponent: () => import('./features/agenda/booking-detail/booking-detail.page').then(m => m.BookingDetailPage)
      }
    ]
  },
  {
    path: 'cart',
    loadComponent: () => import('./features/cart-checkout/cart/cart.page').then(m => m.CartPage)
  },
  {
    path: 'checkout',
    canActivate: [authGuard],
    loadComponent: () => import('./features/cart-checkout/checkout/checkout.page').then(m => m.CheckoutPage)
  },
  {
    path: 'account',
    canActivate: [authGuard, clientGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./features/account/profile/profile.page').then(m => m.ProfilePage)
      },
      {
        path: 'bookings',
        loadComponent: () => import('./features/account/my-bookings/my-bookings.page').then(m => m.MyBookingsPage)
      },
      {
        path: 'photos',
        loadComponent: () => import('./features/account/my-photos/my-photos.page').then(m => m.MyPhotosPage)
      },
      {
        path: 'purchases',
        loadComponent: () => import('./features/account/my-purchases/my-purchases.page').then(m => m.MyPurchasesPage)
      }
    ]
  },
  {
    path: 'admin',
    canActivate: [authGuard, adminGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./features/admin/dashboard/dashboard.page').then(m => m.DashboardPage)
      },
      {
        path: 'services',
        loadComponent: () => import('./features/admin/services/services.page').then(m => m.ServicesPage)
      },
      {
        path: 'photos',
        loadComponent: () => import('./features/admin/photos/photos.page').then(m => m.PhotosPage)
      },
      {
        path: 'bookings',
        loadComponent: () => import('./features/admin/bookings/bookings.page').then(m => m.BookingsPage)
      },
      {
        path: 'users',
        loadComponent: () => import('./features/admin/users/users.page').then(m => m.UsersPage)
      },
      {
        path: 'therapists',
        loadComponent: () => import('./features/admin/therapists/therapists.page').then(m => m.TherapistsPage)
      }
    ]
  },
  {
    path: 'therapist',
    canActivate: [authGuard, therapistGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./features/admin/dashboard/dashboard.page').then(m => m.DashboardPage)
      },
      {
        path: 'schedule',
        loadComponent: () => import('./features/admin/schedule/schedule.page').then(m => m.SchedulePage)
      },
      {
        path: 'bookings',
        loadComponent: () => import('./features/admin/bookings/bookings.page').then(m => m.BookingsPage)
      }
    ]
  },
  {
    path: 'access-denied',
    loadComponent: () => import('./shared/components/access-denied/access-denied.page').then(m => m.AccessDeniedPage)
  },
  {
    path: '**',
    loadComponent: () => import('./shared/components/not-found/not-found.page').then(m => m.NotFoundPage)
  }
];
