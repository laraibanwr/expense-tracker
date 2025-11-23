import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalModule } from 'ngx-bootstrap/modal';
import { FormsModule } from '@angular/forms';

import { ExpensesRoutingModule } from './expenses-routing.module';
import { ExpensesComponent } from './expenses.component';
import { ExpenseListComponent } from './components/expense-list/expense-list.component';
import { FilterExpensePipe } from './pipes/filter-expense.pipe';
import { HighExpenseDirective } from './directives/high-expense.directive';


@NgModule({
  declarations: [
    ExpensesComponent,
    ExpenseListComponent,
    FilterExpensePipe,
    HighExpenseDirective
  ],
  imports: [
    CommonModule,
    ExpensesRoutingModule,
    ModalModule.forRoot(),
    FormsModule
  ]
})
export class ExpensesModule { }
