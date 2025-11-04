import {AfterViewInit, Component, ElementRef, ViewChild} from '@angular/core';
import WebViewer from '@pdftron/webviewer';

@Component({
  selector: 'webviewer',
  templateUrl: './webviewer.component.html',
  standalone: true
})
export class WebViewerComponent implements AfterViewInit {
  @ViewChild('viewer') viewer!: ElementRef;

  ngAfterViewInit(): void {
    WebViewer({
      path: '../../lib/webviewer',
      licenseKey: 'your_license_key', // sign up to get a free trial key at https://dev.apryse.com
      initialDoc: 'https://apryse.s3.amazonaws.com/public/files/samples/WebviewerDemoDoc.pdf',
    }, this.viewer.nativeElement).then(instance => {
      const { annotationManager } = instance.Core;
      annotationManager.enableReadOnlyMode();
    })
  }
}
