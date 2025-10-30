import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
treks: any[]=[]

constructor(private http:HttpClient,private authService:AuthService ){}
ngOnInit(){
  this.loadTreks();}
  loadTreks(){
    this.authService.getTreks().subscribe({
      next:(res)=>{console.log("Treks:",res);
      this.treks=res.data||[];},
      error:(err)=>console.error("Error:",err)
    })}
    viewDetails(trekId: number) {
      // Navigate to the trek details page
      window.location.href = `/trek-details/${trekId}`;
    }
    scrollToTreks() {
  const el = document.getElementById('treks');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}
}
