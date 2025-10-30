import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-booking-admin',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './booking-admin.html',
  styleUrls: ['./booking-admin.css']
})
export class BookingAdmin implements OnInit {
  bookings: any[] = [];
  loading: boolean = false;

  constructor(private authservice:AuthService) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    this.loading = true;
    this.authservice.getBookings().subscribe({
      next: (res: any) => {
        if (res.status === 'success') {
          this.bookings = res.bookings;
        } else {
          alert('Error loading bookings: ' + res.message);
        }
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        alert('Server error while loading bookings');
        this.loading = false;
      }
    });
  }

  cancelBooking(id: number): void {
    if (confirm('Are you sure you want to cancel this booking?')) {
      this.authservice.cancelBooking(id).subscribe({
        next: (res: any) => {
          if (res.status === 'success') {
            alert(res.message);
            this.loadBookings();
          } else {
            alert('Cancel failed: ' + res.message);
          }
        },
        error: (err) => {
          console.error(err);
          alert('Server error while cancelling booking');
        }
      });
    }
  }
}

