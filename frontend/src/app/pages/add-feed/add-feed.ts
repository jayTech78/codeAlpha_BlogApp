import { Component } from '@angular/core';
import { FeedService } from '../../services/feed-service';
import { ActivatedRoute, Router } from '@angular/router';
import { SideNav } from '../side-nav/side-nav';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-feed',
  imports: [SideNav, CommonModule, FormsModule],
  templateUrl: './add-feed.html',
  styleUrl: './add-feed.css',
})
export class AddFeed {
  constructor(
    public feedService: FeedService,
    public router: Router,
    public actr: ActivatedRoute
  ) {}

  userId: any = '';
  feedContent: any = '';
  displayMessage: any = '';

  addFeed(myForm: any) {
    if (myForm.invalid) return;
    this.userId = this.actr.snapshot.params['id'];

    const feedObj = {
      userId: this.userId,
      content: this.feedContent,
    };

    this.feedService.addFeed(feedObj).subscribe((result: any) => {
      if (result.status === true) {
        console.log(result)
        this.displayMessage = 'Feed Added Successfully';
        console.log(this.displayMessage);
        alert(this.displayMessage)
        this.router.navigate(['/feed', result.userId], {
          queryParams: { userId: result.userId },
        });
      } else {
        this.displayMessage = '';
        console.log(this.displayMessage);
      }
    });

  }
}
