import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, NgModule, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-booking',
  imports: [ReactiveFormsModule,CommonModule],
  standalone: true,
  templateUrl: './booking.html',
  styleUrl: './booking.css'
})
export class Booking implements OnInit {
  bookingForm!: FormGroup;
  trekId!: number;
  trekName: string = 'Trek'; // set dynamically if needed
  bookingId!: number;
  amount: number = 0;
  status:string='pending';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    // Get trek ID from route
    this.trekId = Number(this.route.snapshot.paramMap.get('id')) || 0;

    // Initialize form
    this.bookingForm = this.fb.group({
  trekId: [this.trekId],
  leaderName: ['', [
    Validators.required,
    Validators.pattern(/^[A-Za-z ]+$/)   // ✅ only alphabets & spaces
  ]],
  contact: ['', [
    Validators.required,
    Validators.pattern(/^[0-9]{10}$/)
  ]],
  emergencyContact: [''],
  isSolo: [true],
  noOfMembers: [1],
  members: this.fb.array([]),
});

    this.updateMembers();

    // Dynamic validation for emergency contact if solo
    this.bookingForm.get('isSolo')?.valueChanges.subscribe(isSolo => {
      const emergency = this.bookingForm.get('emergencyContact');
      if (isSolo) {
        emergency?.setValidators([Validators.required, Validators.pattern(/^[0-9]{10}$/)]);
      } else {
        emergency?.clearValidators();
      }
      emergency?.updateValueAndValidity();
      this.updateMembers();
    });
  }

  // Get members FormArray
  get members(): FormArray {
    return this.bookingForm.get('members') as FormArray;
  }

  // Update members dynamically for group booking
  updateMembers() {
  const count = this.bookingForm.get('isSolo')?.value
    ? 0
    : (this.bookingForm.get('noOfMembers')?.value || 1);

  this.members.clear();
  for (let i = 0; i < count; i++) {
    this.members.push(
      this.fb.group({
        name: ['', [
          Validators.required,
          Validators.pattern(/^[A-Za-z ]+$/)  // ✅ only letters & spaces
        ]],
        age: ['', [
          Validators.required,
          Validators.min(18)
        ]]
      })
    );
  }
}


  // Submit booking and start payment
  submitAndPay() {
    if (!this.bookingForm.valid) {
      alert('Please fill all required fields correctly.');
      return;
    }
    const user = this.authService.getUser();
  const userId = user ? user.id : 1;
    const bookingData = {
      trekId: this.trekId,
      leaderName: this.bookingForm.get('leaderName')?.value,
      contact: this.bookingForm.get('contact')?.value,
      emergencyContact: this.bookingForm.get('emergencyContact')?.value,
      isSolo: this.bookingForm.get('isSolo')?.value,
      noOfMembers: this.bookingForm.get('isSolo')?.value ? 0 : this.bookingForm.get('noOfMembers')?.value,
      members: this.members.value,
      user_id: userId// dynamic user ID or default 1
    };

    console.log('Booking Data:', bookingData);

    this.authService.addbooking(bookingData).subscribe({
      next: (res: any) => {
        if (res.status === 'success') {
          this.bookingId = res.booking_id;
          this.amount = res.total_amount;
          alert('Booking created! Proceed to payment.');
          this.openRazorpay();
        } else {
          alert('Booking failed: ' + res.message);
        }
      },
      error: (err) => {
        console.error(err);
        alert('Booking failed due to server error.');
      }
    });
  }

  // Razorpay payment
  openRazorpay() {
    if (!this.amount || !this.bookingId) {
      alert('Booking not created yet.');
      return;
    }

    const options: any = {
      key: 'rzp_test_RJQvvD8gkL30mx', // replace with your Razorpay key
      amount: this.amount * 100,
      currency: 'INR',
      name: 'Trek Booking',
      description: 'Complete your trek booking payment',
      handler: (response: any) => {
        console.log('Payment success', response);


        // Update booking status to 'paid'
        this.authService.updatebookingStatus(this.bookingId, response.razorpay_payment_id).subscribe({
          next: (res: any) => {
              console.log('Update response:', res);
            alert('Payment successful & booking confirmed!');
            this.bookingForm.reset();
            this.router.navigate(['/home']);

          },
          error: (err) => {
            console.error('Status update error', err);
            alert('Payment successful but status update failed.');
          }
        });
      },
      prefill: {
        name: this.bookingForm.get('leaderName')?.value,
        contact: this.bookingForm.get('contact')?.value
      },
      theme: { color: '#3399cc' }
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  }}
