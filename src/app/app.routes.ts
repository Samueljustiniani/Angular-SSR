import { Routes } from '@angular/router';
import { InicioComponent } from './feature/inicio/inicio';
import { NosotrosComponent } from './feature/nosotros/nosotros';
import { ProductosComponent } from './feature/productos/productos';

export const routes: Routes = [
  { path: '', redirectTo: '/inicio', pathMatch: 'full' },
  { path: 'inicio', component: InicioComponent },
  { path: 'nosotros', component: NosotrosComponent },
  { path: 'productos', component: ProductosComponent },
  { path: '**', redirectTo: '/inicio' }
];
