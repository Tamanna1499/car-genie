import { Component, signal } from '@angular/core';
import { Dashboard } from './core/dashboard/dashboard';

@Component({
  selector: 'app-root',
  imports: [Dashboard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  protected readonly title = signal('CarGenie');
}
