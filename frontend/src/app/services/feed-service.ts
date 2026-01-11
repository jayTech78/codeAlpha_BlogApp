import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class FeedService {
  
  constructor(public http: HttpClient)
  {

  }
  addFeed(feedObj: any)
  {
    return this.http.post<any>('http://localhost:5000/post/addPost', feedObj)
  }
  onload()
  {
    return this.http.get<any>('http://localhost:5000/post/getPosts')
  }

  likeFeed(likeObj: any)
  {
    return this.http.post<any>('http://localhost:5000/post/like',likeObj)
  }
  unLike(unLikeObj: any)
  {
    return this.http.post<any>('http://localhost:5000/post/unLike', unLikeObj)
  }
  comment(commentObj: any)
  {
    return this.http.post<any>('http://localhost:5000/post/addComment',commentObj)
  }
}