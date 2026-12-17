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
    email:new FormControl("",[Validators.required,Validators.email]),
    password:new FormControl("",[Validators.required,Validators.maxLength(10),Validators.minLength(5), Validators.pattern('^[a-zA-Z ]+$')]),
  })


  redirectSignUp(){
    this.router.navigate(['/signup'])
  }
  

 async handleSubmit(){
  try {
     if(this.formData.invalid){
      this.formData.markAllAsTouched();
      return
     }
     const res=await this.api.postApi('/login',this.formData.value)
     localStorage.setItem("token","data")
     this.router.navigate(['/'])
  } catch (error:any) {
        this.formData.markAllAsTouched();
    this.formData.get("password")?.setErrors({
      backendError:error?.response?.data?.message
    })

  }
     
  }


}
