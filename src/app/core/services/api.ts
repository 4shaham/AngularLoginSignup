import { Injectable, Service } from '@angular/core';
import axios, { AxiosInstance } from 'axios';

@Injectable({
  providedIn: 'root'
})
export class Api {
 private api: AxiosInstance = axios.create({
    baseURL: 'http://localhost:5000/api',
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json'
    }
  });

   async getApi(url:any):Promise<any>{
        const response=await this.api.get(url)  
        return response  
    }

   async postApi(url:string,data?:any):Promise<any>{
        const response=await this.api.post(url,data)
        return response
    }



}
