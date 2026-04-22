import { Component, Output, EventEmitter } from '@angular/core';

@Component({

  selector: 'app-media-upload',

  templateUrl: './media-upload.component.html',

  styleUrls: ['./media-upload.component.css']

})

export class MediaUploadComponent {

  @Output() fileSelected = new EventEmitter<File>();

  preview: string | null = null;

  isDragging = false;

  onFileSelected(event: any): void {

    const file = event.target.files[0];

    if (file) this.processFile(file);

  }

  onDrop(event: DragEvent): void {

    event.preventDefault();

    this.isDragging = false;

    const file = event.dataTransfer?.files[0];

    if (file) this.processFile(file);

  }

  onDragOver(event: DragEvent): void {

    event.preventDefault();

    this.isDragging = true;

  }

  onDragLeave(): void {

    this.isDragging = false;

  }

  processFile(file: File): void {

    const reader = new FileReader();

    reader.onload = (e: any) => this.preview = e.target.result;

    reader.readAsDataURL(file);

    this.fileSelected.emit(file);

  }

  clearPreview(): void {

    this.preview = null;

  }

}
