import { Component, Input, OnInit, OnChanges, OnDestroy } from '@angular/core';

import { TweetService } from '../../tweet/tweet.service';

@Component({

  selector: 'app-timeline',

  templateUrl: './timeline.component.html',

  styleUrls: ['./timeline.component.css']

})

export class TimelineComponent implements OnInit, OnChanges, OnDestroy {

  @Input() feedType: 'for-you' | 'following' = 'for-you';

  tweets: any[] = [];

  isLoading = true;

  error = '';
  private pollIntervel: any;

  constructor(private readonly tweetService: TweetService) {}

  ngOnInit(): void { this.loadTweets(); this.startPolling();}

  ngOnChanges(): void { this.loadTweets(); this.startPolling(); }

  ngOnDestroy(): void{
    this.stopPolling();
  }

  startPolling(): void{
    this.stopPolling();
    this.pollIntervel=setInterval(()=>
    {this.loadTweets(true);},50000);
  }

  stopPolling(): void{
    if(this.pollIntervel){
      clearInterval(this.pollIntervel)
    }
  }

  loadTweets(silent=false): void {

    if(!silent) this.isLoading=true;

    this.isLoading = true;

    this.error = '';

    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

    if (this.feedType === 'following') {

      this.tweetService.getTimeline(currentUser.id).subscribe({

        next: (tweets) => {

          this.tweets = (tweets || []).filter((t: any) => t.status !== 'DELETED').reverse();

          this.isLoading = false;

        },

        error: () => {

          this.tweetService.getAllTweets().subscribe({

            next: (tweets) => {

              this.tweets = (tweets || []).filter((t: any) => t.status !== 'DELETED').reverse();

              this.isLoading = false;

            },

            error: () => { this.error = 'Failed to load tweets.'; this.isLoading = false; }

          });

        }

      });

    } else {

      this.tweetService.getAllTweets().subscribe({

        next: (tweets) => {

          this.tweets = (tweets || []).filter((t: any) => t.status !== 'DELETED').reverse();

          this.isLoading = false;

        },

        error: () => { this.error = 'Failed to load tweets.'; this.isLoading = false; }

      });

    }

  }

  onTweetPosted(): void { this.loadTweets(); }

  onTweetDeleted(tweetId:number): void{
    this.tweets = this.tweets.filter(t=>t.id!==tweetId);
  }

}