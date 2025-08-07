import { Component, signal } from '@angular/core';

@Component({
  standalone: false,
  selector: 'mf-demo',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  protected readonly title = signal('eje-penal-web-mfe-demo');
}
