import { Component, computed, forwardRef, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR,
  NG_VALIDATORS,
  Validator,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './input.component.html',
  styleUrl: './input.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => InputComponent),
      multi: true
    }
  ]
})
export class InputComponent implements ControlValueAccessor, Validator {
  label = input<string>('');
  placeholder = input<string>('');
  required = input<boolean>(false);
  pattern = input<string | RegExp | null>(null);
  type = input<'text' | 'email' | 'password'>('text');
  maxLength = input<number | null>(null);

  value = signal<string>('');
  touched = signal(false);
  disabled = signal(false);

  private controlState = signal<number>(0);

  protected control: AbstractControl | null = null;

  isInvalid = computed(() => {
    this.controlState();
    return (this.touched() || this.control?.dirty) && this.control?.invalid;
  });

  errorKey = computed(() => {
    this.controlState();
    if ((!this.touched() && !this.control?.dirty) || !this.control?.errors) {
      return null;
    }
    return this.getErrorKey(this.control.errors);
  });

  errorParams = computed(() => {
    this.controlState();
    if ((!this.touched() && !this.control?.dirty) || !this.control?.errors) {
      return {};
    }
    return this.getErrorParams(this.control.errors);
  });

  protected onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: string): void {
    this.value.set(value || '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  validate(control: AbstractControl): ValidationErrors | null {
    this.control = control;
    return null;
  }

  onInput(event: Event): void {
    const inputValue = (event.target as HTMLInputElement).value;
    this.value.set(inputValue);
    this.onChange(inputValue);
    if (this.control) {
      this.control.markAsDirty();
      this.control.updateValueAndValidity();
      this.controlState.update(v => v + 1);
    }
  }

  onBlur(): void {
    this.touched.set(true);
    this.onTouched();
    this.controlState.update(v => v + 1);
  }

  protected getErrorKey(errors: ValidationErrors): string {
    const firstError = Object.keys(errors)[0];
    return `validation.${firstError}`;
  }

  protected getErrorParams(errors: ValidationErrors): any {
    const firstError = Object.keys(errors)[0];
    return errors[firstError] || {};
  }
}
