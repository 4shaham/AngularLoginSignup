import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Api } from '../../../core/services/api';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  router=inject(Router)
  api=inject(Api)
  formData = new FormGroup({
    email:new FormControl("",Validators.required),
    password:new FormControl("",Validators.required),
  })


  redirectSignUp(){
    this.router.navigate(['/signup'])
  }
  

 async handleSubmit(){
  try {
    console.log(this.formData.valid)
     if(this.formData.valid){
      return
     }
     const res=await this.api.postApi('/login',this.formData.value)
      localStorage.setItem("token","data")
      this.router.navigate(['/'])
  } catch (error) {
    
  }
     
  }


}
