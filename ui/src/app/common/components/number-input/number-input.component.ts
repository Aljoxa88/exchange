import { Component, computed, forwardRef, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  NG_VALUE_ACCESSOR,
  NG_VALIDATORS,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { InputComponent } from '../input/input.component';

@Component({
  selector: 'app-number-input',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './number-input.component.html',
  styleUrl: './number-input.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => NumberInputComponent),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => NumberInputComponent),
      multi: true
    }
  ]
})
export class NumberInputComponent extends InputComponent {
  min = input<number | null>(null);
  max = input<number | null>(null);
  step = input<number>(1);

  override type = input<'text' | 'email' | 'password'>('text' as any);

  override errorKey = computed(() => {
    this['controlState']();
    if ((!this.touched() && !this.control?.dirty) || !this.control?.errors) {
      return null;
    }
    return this.getErrorKey(this.control.errors);
  });

  override errorParams = computed(() => {
    this['controlState']();
    if ((!this.touched() && !this.control?.dirty) || !this.control?.errors) {
      return {};
    }
    return this.getErrorParams(this.control.errors);
  });

  override onInput(event: Event): void {
    let inputValue = (event.target as HTMLInputElement).value;

    inputValue = inputValue.replace(',', '.');

    this.value.set(inputValue);
    this.onChange(inputValue);
    if (this.control) {
      this.control.markAsDirty();
      this.control.updateValueAndValidity();
      this['controlState'].update((v: number) => v + 1);
    }
  }

  onKeyDown(event: KeyboardEvent): void {
    const allowedKeys = [
      'Backspace', 'Tab', 'Enter', 'Escape', 'ArrowLeft', 'ArrowRight',
      'ArrowUp', 'ArrowDown', 'Delete', 'Home', 'End'
    ];

    if ((event.ctrlKey || event.metaKey) && ['a', 'c', 'v', 'x'].includes(event.key.toLowerCase())) {
      return;
    }

    if (allowedKeys.includes(event.key)) {
      return;
    }

    const currentValue = (event.target as HTMLInputElement).value;
    const key = event.key;

    if (/^\d$/.test(key)) {
      return;
    }

    if ((key === '.' || key === ',') && !currentValue.includes('.') && !currentValue.includes(',')) {
      return;
    }

    const minVal = this.min();
    if (key === '-' && currentValue.length === 0 && (minVal === null || minVal < 0)) {
      return;
    }

    event.preventDefault();
  }

  override validate(control: AbstractControl): ValidationErrors | null {
    this.control = control;

    const value = control.value;
    if (value === null || value === undefined || value === '') {
      return null;
    }

    const numValue = typeof value === 'number' ? value : parseFloat(value);

    if (isNaN(numValue)) {
      return { number: true };
    }

    const min = this.min();
    const max = this.max();

    if (min !== null && numValue < min) {
      return { min: { min, actual: numValue } };
    }

    if (max !== null && numValue > max) {
      return { max: { max, actual: numValue } };
    }

    return null;
  }
}
