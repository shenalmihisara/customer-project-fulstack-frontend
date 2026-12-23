import { NgForOf } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  imports: [NgForOf],
  selector: 'app-update-customer',
  styleUrl: './update-customer.css',
  templateUrl: './update-customer.html',
})
export class UpdateCustomer {

  customerList: any = [];

  constructor(private http:HttpClient){
    this.loadCustomer();
  }
  
  loadCustomer(){
    this.http.get("http://localhost:8080/customer/get-all").subscribe(data => {
      this.customerList = data;
      console.log(data);
    });
  }

  updateCustomer(){
    console.log("hii");
    
  }

}
