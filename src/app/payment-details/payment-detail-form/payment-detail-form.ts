import { Component } from '@angular/core';
import { PaymentDetailService } from '../../shared/payment-detail';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { PaymentDetail } from '../../shared/payment-detail.model';

@Component({
  selector: 'app-payment-detail-form',
  imports: [CommonModule, FormsModule],
  standalone: true,
  templateUrl: './payment-detail-form.html',
  styles: ``,
})
export class PaymentDetailForm {
  constructor(public service: PaymentDetailService) {
  
    }

  onSubmit(form: NgForm){
    this.service.postPaymentDetail()
    .subscribe({
      next: res => {
        this.service.Plist = res as PaymentDetail[];
        this.service.resetFormData(form);
      },
      error : err => {console.log(err)}
    })
  }

}
