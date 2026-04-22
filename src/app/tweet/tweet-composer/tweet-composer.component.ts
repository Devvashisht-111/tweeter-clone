import { Component, Output, EventEmitter } from '@angular/core';

import { TweetService } from '../tweet.service';

@Component({

  selector: 'app-tweet-composer',

  templateUrl: './tweet-composer.component.html',

  styleUrls: ['./tweet-composer.component.css']

})

export class TweetComposerComponent {

  @Output() tweetPosted = new EventEmitter<void>();

  content = '';

  maxLength = 280;

  isLoading = false;

  mediaIds: number[] = [];

  mediaPreviewUrls: string[] = [];

  mediaUploadLoading = false;

  errorMessage = '';

  currentUserPic = JSON.parse(localStorage.getItem('currentUser') || '{}').profilePictureUrl || '';

  currentUserInitial = (JSON.parse(localStorage.getItem('currentUser') || '{}').firstName?.[0] || 'U').toUpperCase();




  constructor(private readonly tweetService: TweetService) { }

  get remaining(): number { return this.maxLength - this.content.length; }

  get isOverLimit(): boolean { return this.remaining < 0; }

  get canTweet(): boolean { return this.content.trim().length > 0 && !this.isOverLimit && !this.isLoading && !this.mediaUploadLoading; }

  onMediaSelect(event: any): void {

    const file = event.target.files[0];

    if (!file) return;

    // Show local preview

    const reader = new FileReader();

    reader.onload = (e: any) => this.mediaPreviewUrls.push(e.target.result);

    reader.readAsDataURL(file);

    // Upload to media service

    this.mediaUploadLoading = true;

    this.errorMessage = '';

    this.tweetService.uploadMedia(file).subscribe({

      next: (res) => {

        this.mediaIds.push(res.mediaId);

        this.mediaUploadLoading = false;

      },

      error: () => {

        this.mediaUploadLoading = false;

        this.errorMessage = 'Media upload failed. Please try again.';

        // Remove the preview we just added

        this.mediaPreviewUrls.pop();

      }

    });

    // Reset input so same file can be selected again

    event.target.value = '';

  }

  removeMedia(index: number): void {

    this.mediaPreviewUrls.splice(index, 1);

    this.mediaIds.splice(index, 1);

  }

  onSubmit(): void {

    if (!this.canTweet) return;

    this.isLoading = true;

    this.errorMessage = '';

    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

    const payload: any = {

      userId: currentUser.id,

      content: this.content

    };

    if (this.mediaIds.length > 0) payload.mediaIds = this.mediaIds;

    this.tweetService.createTweet(payload).subscribe({

      next: () => {

        this.content = '';

        this.mediaIds = [];

        this.mediaPreviewUrls = [];

        this.isLoading = false;

        this.tweetPosted.emit();

      },

      error: () => { this.isLoading = false; }

    });

  }

}