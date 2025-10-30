import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost/trekApi/'; // your PHP API endpoint

  constructor(private http: HttpClient) {}

  

  register(userData: any): Observable<any> {
    return this.http.post(this.apiUrl+'register.php', userData);
  }

  login(loginData:any):Observable<any>{
    return this.http.post(this.apiUrl+'login.php',loginData);
  }

  addTrek(trekData:any):Observable<any>{{
    return this.http.post(this.apiUrl+'add-trek.php',trekData);
  }}

  editTrek(formData: FormData): Observable<any> {
    return this.http.post(this.apiUrl + 'edit-trek.php', formData);
  }

  deleteTrek(id: number): Observable<any> {
      console.log("Deleting ID:", id); // debug

    return this.http.post(this.apiUrl + 'delete-trek.php',{ id });
  }

  getTreks():Observable<any>{
    return this.http.get(this.apiUrl+'get-trek.php');  
  }

  addbooking(bookingData:any):Observable<any>{
    return this.http.post(this.apiUrl+'add-booking.php',bookingData);  }

    getBookings(): Observable<any> {
    return this.http.get(this.apiUrl + 'get-bookings.php');
  }

  cancelBooking(booking_id: number): Observable<any> {
    return this.http.post(this.apiUrl + 'cancel-booking.php', { booking_id });
  }

  updatebookingStatus(bookingId: number, razorpayPaymentId: string): Observable<any> {
  return this.http.post(this.apiUrl + 'update-payment.php', { 
    booking_id: bookingId, 
    razorpay_payment_id: razorpayPaymentId 
  }, {
    headers: { 'Content-Type': 'application/json' }
  });
}

    setUser(user: any) {
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  // Get logged-in user object
  getUser(): { id: number, name?: string } | null {
  const user = localStorage.getItem('user'); // or wherever you store user data
  return user ? JSON.parse(user) : null;
}
  }
