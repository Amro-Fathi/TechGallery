import { Component, signal } from '@angular/core';
import { GalleryComponent } from './components/gallery/gallery.component';

@Component({
  imports: [GalleryComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
}
