import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { GestioRamdonUser } from './services/gestio-ramdon-user/gestio-ramdon-user';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  tittle= 'Jose Tixi - Evualacion_PPW_TixiJ';
}
