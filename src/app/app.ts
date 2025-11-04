import {Component} from '@angular/core';
import {WebViewerComponent} from './webviewer/webviewer.component';

@Component({
  selector: 'app-root',
  imports: [WebViewerComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}
