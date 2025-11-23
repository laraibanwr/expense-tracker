import { Component, OnInit, ViewChild } from '@angular/core';
import { ExpenseService } from '../../services/expense.service';
import { Expense } from 'src/app/shared/models/expense.model';
import { ModalDirective } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-expense-list',
  templateUrl: './expense-list.component.html',
  styleUrls: ['./expense-list.component.css']
})
export class ExpenseListComponent implements OnInit {

  expenses: Expense[] = [];
  totalAmount: number = 0;

  newExpense: Expense = { id: 0, title: '', amount: 0, category: 'Misc', date: '' };

  searchText: string = '';

  @ViewChild('addExpenseModal') addExpenseModal!: ModalDirective;

  constructor(private expenseService: ExpenseService) {}

  ngOnInit(): void {
    this.loadExpenses();
  }

  loadExpenses() {
    this.expenses = this.expenseService.getExpenses();
    this.calculateTotal();
  }

  calculateTotal() {
    this.totalAmount = this.expenses
      .map(e => e.amount)
      .reduce((a, b) => a + b, 0);
  }

  openAddExpense() {
    this.newExpense = { id: 0, title: '', amount: 0, category: 'Misc', date: '' };
    this.addExpenseModal.show();
  }

  saveExpense() {
    if (this.newExpense.id === 0) {
    this.expenseService.addExpense(this.newExpense);
    }
    else {
    this.expenseService.updateExpense(this.newExpense);
    }
    this.loadExpenses();
    this.addExpenseModal.hide();
  }

  deleteExpense(expenseId: number) {
    this.expenseService.deleteExpense(expenseId);
    this.loadExpenses();
  }

  openEditExpense(expense: Expense) {
    this.newExpense = { ...expense };
    this.addExpenseModal.show();
  }
  
}
