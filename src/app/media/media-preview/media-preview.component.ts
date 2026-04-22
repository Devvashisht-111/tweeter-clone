import { Component, Input } from '@angular/core';

@Component({

  selector: 'app-media-preview',

  templateUrl: './media-preview.component.html',

  styleUrls: ['./media-preview.component.css']

})

export class MediaPreviewComponent {

  @Input() url!: string;

  @Input() type: 'image' | 'video' = 'image';

}
