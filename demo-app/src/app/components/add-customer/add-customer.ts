import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-add-customer',
  styleUrl: './add-customer.css',
  templateUrl: './add-customer.html',
})
export class AddCustomer implements OnInit {

  constructor(private http:HttpClient){}

  public customer: any = {
    name: '',
    age: '',
    address: '',
  }

  ngOnInit(): void {
  }

  submitCustomer() {
    this.http.post("http://localhost:8080/customer/add", this.customer).subscribe(data => {
      console.log(data);
      
    })
  }
}
