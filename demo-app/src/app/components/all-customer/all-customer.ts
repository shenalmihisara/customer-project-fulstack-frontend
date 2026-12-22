import { NgForOf } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  imports: [NgForOf],
  selector: 'app-all-customer',
  styleUrl: './all-customer.css',
  templateUrl: './all-customer.html',
})
export class AllCustomer implements OnInit {

  customerList:any = [];

  constructor(private http:HttpClient){
    this.loadCustomer();
    
  }

  ngOnInit(): void {
  }

  loadCustomer() {
    this.http.get("http://localhost:8080/customer/get-all").subscribe(data=>{
      this.customerList = data;
      console.log(data);
      
    })
  }
}
