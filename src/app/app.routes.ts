import { Routes } from '@angular/router';
import { Layout } from './features/protected/layout/layout';
import { authGuard } from './core/guards/auth-guard';

// pages
import { Dashboard } from './features/protected/dashboard/dashboard';
import { Products} from './features/protected/products/products';
import { Cart } from './features/protected/cart/cart';
import { Wishlist } from './features/protected/wishlist/wishlist';
import { Orders} from './features/protected/orders/orders';
import { AiSummary } from './features/protected/ai-summary/ai-summary';
import { ProductDetail } from './features/protected/product-detail/product-detail';

// public
import { Login} from './features/public/login/login';
import { Register } from './features/public/register/register';

export const routes: Routes = [

  // public
  { path: 'login', component: Login },
  { path: 'register', component: Register },

  // 🔥 protected layout
  {
    path: '',
    component: Layout,
    canActivate: [authGuard],
    children: [

      { path: 'dashboard', component: Dashboard },
      { path: 'products', component: Products },
      { path: 'product/:id', component: ProductDetail },
      { path: 'cart', component: Cart },
      { path: 'wishlist', component: Wishlist },
      { path: 'orders', component: Orders },
      { path: 'ai-summary', component: AiSummary },

      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }

    ]
  }
];