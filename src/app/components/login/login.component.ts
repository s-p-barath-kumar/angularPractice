import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  loginForm: FormGroup;
  invalidCheck: boolean = false;
  passwordVisibility: boolean = false;
  userdata: any;
  // currentUserDetails: Object;
  isLoading: boolean = false;

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.loginForm = new FormGroup({
      'email': new FormControl(null, [Validators.required, Validators.email]),
      'password': new FormControl(null, [Validators.required])
    })
  }

  onSubmit() {
    if (this.loginForm.valid) {

      this.invalidCheck = false;
      this.isLoading = true;

      const users = JSON.parse(localStorage.getItem('users') || '[]');

      console.log("user", users)

      console.log(users);

      const user = users.find(
        (x: any) => x.email === this.loginForm.value.email
      );

      console.log("user-------------", user)

      this.isLoading = false;

      if (user) {

        if (user.password === this.loginForm.value.password) {

          this.loginForm.reset();

          if (user.role === 'admin') {
            this.router.navigate(['/admin/consignment']);
          } else if (user.role === 'student') {
            this.router.navigate(['/student/loose-pallet']);
          } else {
            alert('Invalid Role');
          }

        } else {
          alert('Invalid Username or Password');
        }

      } else {
        alert("User doesn't exist. Please Sign Up.");
      }

    } else {
      this.invalidCheck = true;
    }
  }

}
