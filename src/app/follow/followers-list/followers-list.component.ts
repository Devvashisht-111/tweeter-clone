import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FollowService } from '../follow.service';
import { UserService } from '../../user/user.service';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Component({
  selector: 'app-followers-list',
  templateUrl: './followers-list.component.html',
  styleUrls: ['./followers-list.component.css']
})
export class FollowersListComponent implements OnInit {
  users: any[] = [];
  isLoading = true;
  profileUserId!: number;
  currentUserId!: number;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly followService: FollowService,
    private readonly userService: UserService
  ) {}

  ngOnInit(): void {
    const cu = JSON.parse(localStorage.getItem('currentUser') || '{}');
    this.currentUserId = cu.id;
    // Get userId from route param (V2 style); fall back to current user (V1 style)
    const paramId = this.route.snapshot.paramMap.get('userId');
    this.profileUserId = paramId ? +paramId : cu.id;
    this.loadFollowers();
  }

  loadFollowers(): void {
    this.followService.getFollowers(this.profileUserId).subscribe({
      next: (ids) => {
        if (!ids || ids.length === 0) { this.users = []; this.isLoading = false; return; }
        const calls = ids.map(id =>
          this.userService.getUserById(id).pipe(catchError(() => of(null)))
        );
        forkJoin(calls).subscribe({
          next: (usersData: any[]) => {
            this.users = usersData
              .filter(u => u !== null)
              .map((u: any) => ({ ...u, isFollowing: false }));
            // Check which ones the current user follows back
            for (const u of this.users) {
              this.checkFollowStatus(u);
            }
            this.isLoading = false;
          },
          error: () => { this.isLoading = false; }
        });
      },
      error: () => { this.isLoading = false; }
    });
  }

  getInitials(user: any): string { return (user.firstName?.[0] || 'U').toUpperCase(); }

  goToProfile(userId: number): void { this.router.navigate(['/user', userId]); }

  follow(user: any): void {
    this.followService.follow(this.currentUserId, user.id).subscribe({
      next: () => user.isFollowing = true,
      error: () => {}
    });
  }

  unfollow(user: any): void {
    this.followService.unfollow(this.currentUserId, user.id).subscribe({
      next: () => user.isFollowing = false,
      error: () => {}
    });
  }

  goBack(): void { this.router.navigate(['/user', this.profileUserId]); }

  private checkFollowStatus(u: any): void {
    this.followService.isFollowing(this.currentUserId, u.id).subscribe({
      next: (val) => { u.isFollowing = val; },
      error: () => {}
    });
  }
}
