import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../user/user.service';
import { FollowService } from '../../follow/follow.service';

@Component({
  selector: 'app-search-users',
  templateUrl: './search-users.component.html',
  styleUrls: ['./search-users.component.css']
})
export class SearchUsersComponent implements OnInit {
  users: any[] = [];
  isLoading = false;
  query = '';
  currentUserId!: number;

  constructor(private readonly route: ActivatedRoute, private readonly router: Router, private readonly userService: UserService, private readonly followService: FollowService) {}

  ngOnInit(): void {
    const cu = JSON.parse(localStorage.getItem('currentUser') || '{}');
    this.currentUserId = cu.id;
    this.route.queryParams.subscribe(params => {
      this.query = params['q'] || '';
      if (this.query) this.search();
    });
  }

  search(): void {
    this.isLoading = true;
    this.userService.searchUsers(this.query).subscribe({
      next: (data) => {
        this.users = (data || []).map((u: any) => ({ ...u, isFollowing: false }));
        this.checkFollowing();
        this.isLoading = false;
      },
      error: () => { this.isLoading = false; }
    });
  }

  checkFollowing(): void {
    for (const u of this.users) {
      this.followService.isFollowing(this.currentUserId, u.id).subscribe({
        next: (val) => { u.isFollowing = val; },
        error: () => {}
      });
    }
  }

  getInitials(user: any): string { return (user.firstName?.[0] || 'U').toUpperCase(); }

  goToProfile(userId: number): void { this.router.navigate(['/user', userId]); }

  onFollow(userId: number): void {
    this.followService.follow(this.currentUserId, userId).subscribe({
      next: () => { const u = this.users.find(x => x.id === userId); if (u) u.isFollowing = true; },
      error: () => {}
    });
  }
  onUnfollow(userId: number): void {
    this.followService.unfollow(this.currentUserId, userId).subscribe({
      next: () => { const u = this.users.find(x => x.id === userId); if (u) u.isFollowing = false; },
      error: () => {}
    });
  }
}
