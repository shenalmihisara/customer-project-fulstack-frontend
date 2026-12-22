import { Routes } from '@angular/router';
import { AllCustomer } from './components/all-customer/all-customer';
import { AddCustomer } from './components/add-customer/add-customer';
import { DeleteCustomer } from './components/delete-customer/delete-customer';

export const routes: Routes = [
    {
        path: "",
        component: AllCustomer,
    },

    {
        path: "addCustomer",
        component: AddCustomer
    },

    {
        path: "DeleteCustomer",
        component: DeleteCustomer
    }
];
