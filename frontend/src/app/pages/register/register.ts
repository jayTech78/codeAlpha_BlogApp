import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';
import {Router} from '@angular/router'

@Component({
  selector: 'app-register',
  imports: [FormsModule, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  constructor(public auth:Auth, public router: Router){}

  public userName: string = '';
  public passWord: string = '';
  public email: string = '';
  public biography: string = '';
  private selectedFile: File | null = null;

  // ✅ File input handler
  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  onSubmit(myForm: any) {
    // console.log('got here')
    const formData = new FormData();
    formData.append('userName', this.userName);
    formData.append('email', this.email);
    formData.append('bio', this.biography);
    formData.append('password', this.passWord);

    if (this.selectedFile) {
      formData.append('profilePicture', this.selectedFile);
    }
    // console.log(formData.get('password'));
    this.auth.signUp(formData).subscribe({
      next: (res) => {
        if (res.status === true) {
          this.router.navigate(['/Login']);
        }
        console.log('Result:', res);
      },
      error: (err) => {
        console.error('Error:', err);
      },
    });
  }
}
