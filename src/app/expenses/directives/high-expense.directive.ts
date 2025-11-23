import { Directive, ElementRef, Input, OnChanges, Renderer2, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appHighExpense]'
})
export class HighExpenseDirective implements OnChanges {

  @Input() appHighExpense: number = 0;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (this.appHighExpense > 1000) {
      this.renderer.setStyle(this.el.nativeElement, 'background-color', '#ffcece');
      this.renderer.setStyle(this.el.nativeElement, 'font-weight', 'bold');
    } else {
      this.renderer.removeStyle(this.el.nativeElement, 'background-color');
      this.renderer.removeStyle(this.el.nativeElement, 'font-weight');
    }
  }
}
