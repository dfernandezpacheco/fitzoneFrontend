import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'fitzoneFrontend';

  constructor(public router: Router) {}

  esRutaSinHeader(): boolean {
    const ruta = this.router.url;
    return ruta.startsWith('/socio')
      || ruta.startsWith('/admin')
      || ruta.startsWith('/recepcion')
      || ruta.startsWith('/login');
  }
}
