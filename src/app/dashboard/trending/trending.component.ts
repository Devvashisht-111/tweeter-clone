import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TweetService } from '../../tweet/tweet.service';

@Component({
  selector: 'app-trending',
  templateUrl: './trending.component.html',
  styleUrls: ['./trending.component.css']
})
export class TrendingComponent implements OnInit {
  trends: any[] = [];
  isLoading = true;

  constructor(private readonly tweetService: TweetService, private readonly router: Router) {}

  ngOnInit(): void {
    this.tweetService.getTrendingHashtags().subscribe({
      next: (data) => { this.trends = data || []; this.isLoading = false; },
      error: () => { this.isLoading = false; }
    });
  }

  formatCount(count: number): string {
    if (count >= 1000) return (count / 1000).toFixed(1) + 'K';
    return String(count);
  }

  searchHashtag(tag: string): void {
    this.router.navigate(['/search/tweets'], { queryParams: { q: tag } });
  }
}
