import { NgForOf } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import id from '@angular/common/locales/extra/id';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [NgForOf, FormsModule],
  selector: 'app-update-customer',
  styleUrl: './update-customer.css',
  templateUrl: './update-customer.html',
})
export class UpdateCustomer {

  customerList: any = [];

  constructor(private http: HttpClient) {
    this.loadCustomer();
  }

  loadCustomer() {
    this.http.get("http://localhost:8080/customer/get-all").subscribe(data => {
      this.customerList = data;
      console.log(data);
    });
  }


  updateCustomer(customer: any) {
    this.http.put(`http://localhost:8080/customer/updateById/${customer.id}`, customer).subscribe({
      next: () => {
        alert("Customer updated successfully");
        this.loadCustomer();
      }
    })
  }

}