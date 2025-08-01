
import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({ selector: '[appHighlight]' })
export class HighlightDirective {
  constructor(private el: ElementRef) {}

  @HostListener('focus') onFocus() {
    this.el.nativeElement.style.border = '2px solid blue';
  }

  @HostListener('blur') onBlur() {
    this.el.nativeElement.style.border = '';
  }
}
