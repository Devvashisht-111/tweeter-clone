import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TweetService } from '../../tweet/tweet.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-search-tweets',
  templateUrl: './search-tweets.component.html',
  styleUrls: ['./search-tweets.component.css']
})
export class SearchTweetsComponent implements OnInit {
  tweets: any[] = [];
  isLoading = false;
  query = '';

  constructor(private readonly route: ActivatedRoute, private readonly tweetService: TweetService, private readonly http: HttpClient) { }

  enrichTweets(): void {

    const uniqueIds = [...new Set(this.tweets.map((t: any) => t.userId))];

    for (const userId of uniqueIds) {

      this.http.get<any>(`http://localhost:8000/infyusers/${userId}`).subscribe({

        next: (user) => {

          for (const t of this.tweets.filter(t => t.userId === userId)) {
            t.firstName = user.firstName;
            t.lastName = user.lastName;
            t.username = user.username;
            t.profilePictureUrl = user.profilePictureUrl;
          }

        },

        error: () => { }

      });

    }

  }


  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.query = params['q'] || '';
      if (this.query) this.search();
    });
  }

  search(): void {
    this.isLoading = true;
    const obs = this.query.startsWith('#')
      ? this.tweetService.searchByHashtag(this.query.substring(1))
      : this.tweetService.searchByContent(this.query);
    obs.subscribe({
      next: (data) => {

        this.tweets = data || [];

        this.enrichTweets();

        this.isLoading = false;

      },

      error: () => { this.tweets = []; this.isLoading = false; }
    });
  }

  getInitials(tweet: any): string { return `U${tweet.userId}`; }
}
