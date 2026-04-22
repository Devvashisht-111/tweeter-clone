import { Component, OnInit } from '@angular/core';
import { TweetService } from '../tweet.service';

@Component({
  selector: 'app-tweet-list',
  templateUrl: './tweet-list.component.html',
  styleUrls: ['./tweet-list.component.css']
})
export class TweetListComponent implements OnInit {
  tweets: any[] = [];
  isLoading = true;

  constructor(private readonly tweetService: TweetService) {}

  ngOnInit(): void {
    this.tweetService.getAllTweets().subscribe({
      next: (data) => { this.tweets = (data || []).filter((t: any) => t.status !== 'DELETED').reverse(); this.isLoading = false; },
      error: () => { this.isLoading = false; }
    });
  }
}
