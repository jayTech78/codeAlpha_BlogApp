import { Component } from '@angular/core';
import { SideNav } from '../side-nav/side-nav';
import { ActivatedRoute } from '@angular/router';
import { FeedService } from '../../services/feed-service';
import { GetFeeds } from '../get-feeds/get-feeds';

@Component({
  selector: 'app-feed',
  standalone: true,
  imports: [SideNav, GetFeeds],
  templateUrl: './feed.html',
  styleUrls: ['./feed.css'],
})
export class Feed {
  constructor(public actr: ActivatedRoute) {}
  userId: any = '';

  ngOnInit() {
    this.userId = this.actr.snapshot.params['id'];
  }
}
