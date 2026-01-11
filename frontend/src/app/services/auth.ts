import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Auth {
   constructor(public http: HttpClient)
  {
     
  }
  public signUp(registerObj: Object)
  {
    console.log('got here')
    return this.http.post<any>("http://localhost:5000/user/signUp",registerObj)
  }
  public signIn(loginObj :Object)
  {
    return this.http.post<any>("http://localhost:5000/user/signIn", loginObj);
  }
}
