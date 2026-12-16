import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-signup',
  styleUrl: './signup.css',
  templateUrl: './signup.html',
})
export class Signup {
  formData=new FormGroup({
    email:new FormControl(''),
    password:new FormControl('')
  })

  handleSubmit(){
    console.log(this.formData.value)
  }
}
