import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-loginpage',
  imports: [FormsModule],
  templateUrl: './loginpage.html',
  styleUrl: './loginpage.scss',
})
export class Loginpage {
username:string='';
password:string='';
remember:boolean=false;
message:string='';
router=inject(Router); //در اینجا به روتر انگولار احتیاج داریم
login(){
if (this.username=='admin'&& this.password=='admin') {
  this.router.navigateByUrl('/private/dashboard');
} else {
  this.message='خطا:نام کاربری یا کلمه عبور صحیح نیست'
}
}
}
