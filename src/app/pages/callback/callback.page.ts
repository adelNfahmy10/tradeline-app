import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import {
  IonContent,
  IonRefresherContent,
  IonRefresher,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonFooter,
} from '@ionic/angular/standalone';

import { Router } from '@angular/router';
import { CallBackService } from 'src/core/services/callback/call-back-service';
import { GlobalRefreshService } from 'src/core/services/global-refresh/global-refresh-service';
import { ToastrService } from 'ngx-toastr';
import { TabsComponent } from 'src/app/components/tabs/tabs.component';

@Component({
  selector: 'app-callback',
  templateUrl: './callback.page.html',
  styleUrls: ['./callback.page.scss'],
  standalone: true,
  imports: [
    IonFooter,
    IonTitle,
    IonBackButton,
    IonButtons,
    IonToolbar,
    IonHeader,
    CommonModule,
    ReactiveFormsModule,
    IonContent,
    IonRefresher,
    IonRefresherContent,
    TabsComponent,
  ],
})
export class CallbackPage {
  private readonly _FormBuilder = inject(FormBuilder);
  private readonly _CallbackService = inject(CallBackService);
  private readonly _GlobalRefreshService = inject(GlobalRefreshService);
  private readonly _ToastrService = inject(ToastrService);
  private readonly _Router = inject(Router);

  isSubmitting = false;

  callbackForm: FormGroup = this._FormBuilder.group({
    description: ['', [Validators.required, Validators.minLength(10)]],

    name: ['', [Validators.required, Validators.minLength(3)]],

    phone_number: [
      '',
      [Validators.required, Validators.pattern(/^[0-9+ ]{8,15}$/)],
    ],

    email: ['', [Validators.required, Validators.email]],

    serial_number: ['', Validators.required],

    device_details: ['', [Validators.required, Validators.minLength(5)]],
  });

  get f() {
    return this.callbackForm.controls;
  }

  getValidationMessage(field: string): string {
    const control = this.callbackForm.get(field);

    if (!control || !control.touched || !control.errors) {
      return '';
    }

    if (control.hasError('required')) {
      return 'This field is required.';
    }

    if (control.hasError('email')) {
      return 'Please enter a valid email address.';
    }

    if (control.hasError('pattern')) {
      return 'Please enter a valid phone number (8–15 digits).';
    }

    if (control.hasError('minlength')) {
      const minLength = control.getError('minlength').requiredLength;

      return `Please enter at least ${minLength} characters.`;
    }

    return 'Please enter a valid value.';
  }

  submitCallbackForm(): void {
    if (this.callbackForm.invalid) {
      this.callbackForm.markAllAsTouched();

      this._ToastrService.warning(
        'Please complete all required fields correctly.'
      );

      return;
    }

    if (this.isSubmitting) return;

    const data = this.callbackForm.getRawValue();

    this.isSubmitting = true;
    this.callbackForm.disable();

    this._CallbackService.sendCallback(data).subscribe({
      next: (res) => {
        this._ToastrService.success(
          'Your callback request has been submitted successfully.'
        );

        this.callbackForm.reset();

        this._Router.navigate(['/home']);
      },

      error: (err) => {
        console.error('Submit Callback Error:', err);

        this._ToastrService.error(
          err?.error?.detail ||
            err?.error?.message ||
            'Something went wrong while submitting your request. Please try again.'
        );

        this.isSubmitting = false;
        this.callbackForm.enable();
      },
    });
  }

  handleRefresh(event: any): void {
    this._GlobalRefreshService.refresh();

    setTimeout(() => {
      event.target.complete();
    }, 1500);
  }
}
