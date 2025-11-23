import { Pipe, PipeTransform } from '@angular/core';
import { Expense } from 'src/app/shared/models/expense.model';

@Pipe({
  name: 'filterExpense'
})
export class FilterExpensePipe implements PipeTransform {

  transform(expenses: Expense[], searchText: string): Expense[] {
    if(!expenses) return [];
    if(!searchText) return expenses;

    searchText = searchText.trim().toLowerCase();

    return expenses.filter( expense => 
      expense.title.trim().toLowerCase().includes(searchText) || 
      expense.category.trim().toLowerCase().includes(searchText)
    );
  }

}
