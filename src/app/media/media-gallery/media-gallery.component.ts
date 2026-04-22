import { Component, OnInit } from '@angular/core';
import { MediaService } from '../media.service';

@Component({
  selector: 'app-media-gallery',
  templateUrl: './media-gallery.component.html',
  styleUrls: ['./media-gallery.component.css']
})
export class MediaGalleryComponent implements OnInit {
  mediaItems: any[] = [];
  isLoading = true;

  constructor(private readonly mediaService: MediaService) {}

  ngOnInit(): void {
    const cu = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (cu.id) {
      this.mediaService.getMediaByUser(cu.id).subscribe({
        next: (items) => { this.mediaItems = items || []; this.isLoading = false; },
        error: () => { this.mediaItems = []; this.isLoading = false; }
      });
    } else {
      this.isLoading = false;
    }
  }
}
