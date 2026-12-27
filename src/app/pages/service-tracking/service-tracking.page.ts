import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import {
  IonContent,
  IonRefresher,
  IonRefresherContent,
  IonHeader,
  IonFooter,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
} from '@ionic/angular/standalone';

import { AuthService } from 'src/core/services/auth/auth-service';
import { GlobalRefreshService } from 'src/core/services/global-refresh/global-refresh-service';
import { TabsComponent } from 'src/app/components/tabs/tabs.component';
import { SearchModalComponent } from 'src/app/components/search-modal/search-modal.component';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-service-tracking',
  templateUrl: './service-tracking.page.html',
  styleUrls: ['./service-tracking.page.scss'],
  standalone: true,
  imports: [
    IonTitle,
    IonBackButton,
    IonButtons,
    IonToolbar,
    IonFooter,
    IonHeader,
    CommonModule,
    ReactiveFormsModule,
    IonContent,
    IonRefresher,
    IonRefresherContent,
    TabsComponent,
    SearchModalComponent,
  ],
})
export class ServiceTrackingPage {
  private readonly _AuthService = inject(AuthService);
  private readonly _FormBuilder = inject(FormBuilder);
  private readonly _GlobalRefreshService = inject(GlobalRefreshService);
  private readonly _ToastrService = inject(ToastrService);

  token = this._AuthService.token;

  serviceTrackForm: FormGroup = this._FormBuilder.group({
    digits: ['', [Validators.required, Validators.pattern(/^[0-9]{4}$/)]],
    phone: [
      '',
      [
        Validators.required,
        Validators.pattern(/^(?=(?:\D*\d){8,15}\D*$)\+?[0-9\s()-]+$/),
      ],
    ],
  });

  get f() {
    return this.serviceTrackForm.controls;
  }

  getValidationMessage(field: string): string {
    const control = this.serviceTrackForm.get(field);

    if (!control || !control.touched || !control.errors) {
      return '';
    }

    if (control.hasError('required')) {
      return 'This field is required.';
    }

    if (field === 'digits' && control.hasError('pattern')) {
      return 'Please enter a valid 4-digit maintenance code.';
    }

    if (field === 'phone' && control.hasError('pattern')) {
      return 'Please enter a valid phone number (8–15 digits).';
    }

    return 'Please enter a valid value.';
  }

  submitServiceTracking(): void {
    if (this.serviceTrackForm.invalid) {
      this.serviceTrackForm.markAllAsTouched();
      return;
    }

    const data = {
      digits: String(this.serviceTrackForm.value.digits).trim(),
      phone: String(this.serviceTrackForm.value.phone).trim(),
    };

    this._ToastrService.info(
      'Service tracking is currently unavailable. We are working on making it available soon. Please check back later.'
    );

    console.log('Service Tracking Data:', data);
  }

  handleRefresh(event: any): void {
    this._GlobalRefreshService.refresh();

    setTimeout(() => {
      event.target.complete();
    }, 1500);
  }
}
