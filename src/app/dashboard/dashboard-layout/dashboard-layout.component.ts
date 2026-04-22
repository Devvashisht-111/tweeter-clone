import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { TweetService } from '../../tweet/tweet.service';

@Component({
  selector: 'app-dashboard-layout',
  templateUrl: './dashboard-layout.component.html',
  styleUrls: ['./dashboard-layout.component.css']
})
export class DashboardLayoutComponent implements OnInit {
  isDark = false;
  isMobileMenuOpen = false;
  isComposerOpen = false;
  tweetContent = '';
  activeRoute = '';
  mediaPreview: string | null = null;
  showEmojiPicker = false;
  scheduleDate = '';
  showSchedule = false;
  isPosting = false;
  composerTab: 'compose' | 'preview' = 'compose';
  emojis = ['😀', '😂', '😍', '🔥', '👏', '🙌', '💯', '🎉', '❤️', '😎', '🚀', '✨', '😊', '🙏', '💪'];
  currentUser: any = null;
  navLinks: any[] = [];
  mediaId: number | null = null;

  constructor(private readonly router: Router, private readonly tweetService: TweetService) { }

  ngOnInit(): void {
    this.currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    this.navLinks = [
      { label: 'Home', route: '/dashboard/home', icon: '🏠' },
      { label: 'Search', route: '/search', icon: '🔍' },
      { label: 'Profile', route: `/user/${this.currentUser?.id}`, icon: '👤' }
    ];
    this.activeRoute = this.router.url;
    this.router.events.pipe(filter(e => e instanceof NavigationEnd))
      .subscribe((e: any) => this.activeRoute = e.urlAfterRedirects);
    const saved = localStorage.getItem('twitter-theme');
    if (saved === 'dark') { this.isDark = true; document.documentElement.dataset['theme'] = 'dark'; }
  }

  toggleTheme(): void {
    this.isDark = !this.isDark;
    document.documentElement.dataset['theme'] = this.isDark ? 'dark' : 'light';
    localStorage.setItem('twitter-theme', this.isDark ? 'dark' : 'light');
  }
  isActive(route: string): boolean { return this.activeRoute.startsWith(route); }
  toggleMobileMenu(): void { this.isMobileMenuOpen = !this.isMobileMenuOpen; }

  openComposer(): void { this.isComposerOpen = true; this.composerTab = 'compose'; }
  closeComposer(): void {
    this.isComposerOpen = false; this.tweetContent = '';
    this.mediaPreview = null; this.mediaId = null; this.showEmojiPicker = false;
    this.showSchedule = false; this.scheduleDate = '';
  }
  onMediaSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const r = new FileReader();
    r.onload = (e: any) => this.mediaPreview = e.target.result;
    r.readAsDataURL(file);
    this.tweetService.uploadMedia(file).subscribe({
      next: (res) => { this.mediaId = res.mediaId; },
      error: () => { this.mediaPreview = null; }
    });
  }
  removeMedia(): void { this.mediaPreview = null; this.mediaId = null }
  toggleEmojiPicker(): void { this.showEmojiPicker = !this.showEmojiPicker; }
  addEmoji(emoji: string): void { this.tweetContent += emoji; this.showEmojiPicker = false; }
  toggleSchedule(): void { this.showSchedule = !this.showSchedule; }

  postTweet(): void {
    if (!this.tweetContent.trim() || this.isPosting) return;
    this.isPosting = true;
    const cu = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const payload: any = { userId: cu.id, content: this.tweetContent };
    if (this.mediaId) payload.mediaIds = [this.mediaId];
    if (this.scheduleDate) {

      const d = new Date(this.scheduleDate);

      const pad = (n: number) => String(n).padStart(2, '0');

      payload.scheduledTime = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:00`;

    }



    this.tweetService.createTweet(payload).subscribe({
      next: () => { this.isPosting = false; this.closeComposer(); },
      error: () => { this.isPosting = false; }
    });
  }

  logout(): void { localStorage.clear(); this.router.navigate(['/auth/login']); }
}
