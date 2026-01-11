import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(public auth: Auth, public router: Router) {}

  email = '';
  passWord = '';
  id = '';

  onSubmit(myform: any) {
    const signInObj = {
      email: this.email,
      password: this.passWord,
    };

    this.auth.signIn(signInObj).subscribe((result: any) => {
      console.log(result.user_Id);
      if (result.status === true) {
        this.router.navigate(['/feed', result.user_Id], {
          queryParams: { userId: result.user_Id },
        });
      }else {
        console.log("Error:", result)
      }
    });
  }
}
