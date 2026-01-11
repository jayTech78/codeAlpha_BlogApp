import { Component, Input, OnInit } from '@angular/core';
import { FeedService } from '../../services/feed-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-get-feeds',
  standalone:true,
  imports: [FormsModule, CommonModule],
  templateUrl: './get-feeds.html',
  styleUrls: ['./get-feeds.css'],
})
export class GetFeeds implements OnInit {
  @Input() userId: any;
  feeds: any[] = [];
  displayMessage = '';
  messageType = ''; // success | error

  constructor(private feedService: FeedService) {}

  ngOnInit() {
    this.loadFeeds();
  }

  // Load feeds from backend
loadFeeds() {
  this.feedService.onload().subscribe((res: any) => {
    this.feeds = (res.posts || []).map((f: any) => ({
      ...f,
      likes: Array.isArray(f.likes) ? f.likes : [],
      comments: Array.isArray(f.comments) ? f.comments : []
    }));
    console.log(this.feeds[0].content);
  });
}


  showMessage(msg: string, type: 'success' | 'error' = 'success') {
    this.displayMessage = msg;
    this.messageType = type;
    setTimeout(() => (this.displayMessage = ''), 2000);
  }

  like(feed: any) {
    this.feedService.likeFeed({ postId: feed._id, userId: this.userId })
      .subscribe((res: any) => {
        if (res.status) {
          this.showMessage(res.message, 'success');
          if (!feed.likes.includes(this.userId)) feed.likes.push(this.userId);
        } else { 
          this.showMessage(res.message, 'error');
        }
      });
  }

  unlike(feed: any) {
    this.feedService.unLike({ postId: feed._id, userId: this.userId })
      .subscribe((res: any) => {
        this.showMessage(res.message, 'success');
        feed.likes = feed.likes.filter((id: any) => id !== this.userId);
      });
  }

  comment(feed: any, text: string) {
    if (!text.trim()) return;

    this.feedService.comment({ postId: feed._id, userId: this.userId, text })
      .subscribe((res: any) => {
        this.showMessage(res.message, 'success');
        feed.comments.push({ userId: this.userId, text });
      });
  }
}
