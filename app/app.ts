import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LunarConverterComponent } from './lunar-converter/lunar-converter';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    LunarConverterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Ex10_LunarNewyear');
}
