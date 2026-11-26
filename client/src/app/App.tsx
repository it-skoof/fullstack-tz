import { ProductsPage } from '@/pages/products-page';
import { DashboardPage } from '@/pages/dashboard-page';
import { BrowserRouter, Route, Routes } from 'react-router';
import { Layout } from './layout';
import { ToastProvider } from '@/shared/ui/Toast/Toast';




export function App() {
  
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route Component={Layout}>
              <Route path='/' Component={DashboardPage}/>
              <Route path='/products' Component={ProductsPage}/>
          </Route>
        </Routes>
      
      </BrowserRouter>
    </ToastProvider>
  );
}
