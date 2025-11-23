import { Injectable } from '@angular/core';
import { Expense } from 'src/app/shared/models/expense.model';

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {

  private localStorageKey = 'expenses_data';
  private expenses: Expense[] = [];

  constructor() {
    this.loadExpenses();
  }

  private loadExpenses() {
    const stored = localStorage.getItem(this.localStorageKey);
    this.expenses = stored ? JSON.parse(stored) : [];
  }

  private saveExpenses() {
    localStorage.setItem(this.localStorageKey, JSON.stringify(this.expenses));
  }

  getExpenses(): Expense[] {
    return this.expenses;
  }

  addExpense(expense: Expense) {
    expense.id = Date.now();
    this.expenses.push(expense);
    this.saveExpenses();
  }

  deleteExpense(expenseId: number) {
    this.expenses = this.expenses.filter(exp => exp.id !== expenseId);
    this.saveExpenses();
  }

  updateExpense(updatedExpense: Expense) {
    this.expenses = this.expenses.map(exp => 
      exp.id === updatedExpense.id ? updatedExpense : exp
    );
    this.saveExpenses();
  }
  
}
