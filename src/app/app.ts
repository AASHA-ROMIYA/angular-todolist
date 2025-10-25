import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Lists } from './lists/lists';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Lists],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('to-do-list');
}
