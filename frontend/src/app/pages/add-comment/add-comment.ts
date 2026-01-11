import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FeedService } from '../../services/feed-service';

@Component({
  selector: 'app-add-comment',
  imports: [],
  templateUrl: './add-comment.html',
  styleUrl: './add-comment.css',
})
export class AddComment {
  
  constructor(public actr: ActivatedRoute, public feedService: FeedService, public router: Router){}
  userId:any = ''
  feedContent: any=''
  displayMessage: any =''
  postId:any = ''

addComment()
  {
     this.userId = this.actr.snapshot.params['id']
     this.postId = this.actr.snapshot.params['postId']
    const commentObj = {
      userId: this.userId,
      text: this.feedContent
    }
    this.feedService.comment(commentObj).subscribe((result: any)=>
    {
      if(result.status === true)
      {
        this.displayMessage = result.message
        this.router.navigate(['/feed', result.user_Id], {
          queryParams: { userId: result.user_Id },
        });
      }
      else{
        this.displayMessage = ""
      }
    })
  }
}
