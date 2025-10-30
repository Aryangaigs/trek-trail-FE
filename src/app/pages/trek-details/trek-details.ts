import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-trek-details',
  imports: [CommonModule],
  templateUrl: './trek-details.html',
  styleUrl: './trek-details.css'
})
export class TrekDetails {
 trek: any;
  trekId: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.trekId = this.route.snapshot.paramMap.get('id');
    if (this.trekId) {
      this.http.get(`http://localhost/trekApi/get-trek.php?id=${this.trekId}`)
        .subscribe((res: any) => {
          if (res.status === 'success') {
            this.trek = res.data;
          }
        });
    }
  }

  goToBooking() {
    this.router.navigate(['/booking', this.trekId]);
  }
}
