import { NgForOf } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  imports: [NgForOf],
  selector: 'app-delete-customer',
  styleUrl: './delete-customer.css',
  templateUrl: './delete-customer.html',
})
export class DeleteCustomer implements OnInit {

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.loadCustomer();
  }

  customerList: any = [];

  loadCustomer() {
    this.http.get("http://localhost:8080/customer/get-all").subscribe(data => {
      this.customerList = data;
      console.log(data);

    });
  }

  deleteCustomer(id: any) {
    this.http.delete(`http://localhost:8080/customer/deleteById/${id}`).subscribe(data => {
      alert(data + " Customer deleted successfully");
      console.log("hiii");
      this.loadCustomer();
    })
  }
}
