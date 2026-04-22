import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { MediaUploadComponent } from './media-upload/media-upload.component';
import { MediaPreviewComponent } from './media-preview/media-preview.component';
import { MediaGalleryComponent } from './media-gallery/media-gallery.component';
import { MediaService } from './media.service';

const routes: Routes = [
  { path: '', component: MediaGalleryComponent }
];

@NgModule({
  declarations: [MediaUploadComponent, MediaPreviewComponent, MediaGalleryComponent],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule.forChild(routes), HttpClientModule],
  exports: [MediaUploadComponent, MediaPreviewComponent, MediaGalleryComponent],
  providers: [MediaService]
})
export class MediaModule {}
