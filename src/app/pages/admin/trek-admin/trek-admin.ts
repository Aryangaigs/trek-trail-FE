import { Component } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-trek-admin',
  imports: [FormsModule,CommonModule],
  templateUrl: './trek-admin.html',
  styleUrls: ['./trek-admin.css']
})
export class TrekAdmin {
  trek = {
    id: '',
    name: '',
    location: '',
    date: '',
    difficulty: '',
    price: '',
    itinerary: ''
  };

  treks: any[] = [];
  selectedFile: File | null = null;
  showForm = false;
  isEditing = false; // ✅ To check add vs edit mode

  constructor(private authService: AuthService, private http: HttpClient) {}

  ngOnInit() {
    this.loadTreks();
  }

  // ✅ Load all treks
  loadTreks() {
    this.authService.getTreks().subscribe({
      next: (res) => {
        console.log("Treks:", res);
        this.treks = res.data || [];
      },
      error: (err) => console.error("Error::", err)
    });
    
  }

  toggleForm() {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.resetForm();
    }
  }

  // ✅ File upload handler
  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  // ✅ Submit form (add or edit)
  onSubmit() {
    const formData = new FormData();
    formData.append('name', this.trek.name);
    formData.append('location', this.trek.location);
    formData.append('date', this.trek.date);
    formData.append('difficulty', this.trek.difficulty);
    formData.append('price', this.trek.price);
    formData.append('itinerary', this.trek.itinerary);

    if (this.selectedFile) {
      formData.append('image', this.selectedFile, this.selectedFile.name);
    }

    if (this.isEditing) {
      formData.append('id', this.trek.id); // ✅ Send trek ID for update
      this.authService.editTrek(formData).subscribe({
        next: (res) => {
          console.log("Updated:", res);
          alert("Trek updated successfully");
          this.loadTreks();
          this.resetForm();
        },
        error: (err) => console.error("Error:", err)
      });
    } else {
      this.authService.addTrek(formData).subscribe({
        next: (res) => {
          console.log("Added:", res);
          alert("Trek added successfully");
          this.loadTreks();
          this.resetForm();
        },
        error: (err) => console.error("Error:", err)
      });
    }
  }

  // ✅ Populate form for editing
  editTrek(trek: any) {
    this.trek = { ...trek };
    this.isEditing = true;
    this.showForm = true;
  }

  // ✅ Delete trek
  deleteTrek(id: number) {
  if (confirm("Are you sure you want to delete this trek?")) {
    this.authService.deleteTrek(id).subscribe({
      next: (res: any) => {
        if (res.success ) {
          alert(res.message);
          this.loadTreks();
        } else {
          alert('Delete failed: ' + res.message);
        }
      },
      error: (err) => {
        console.error("Delete error:", err);
        alert("Server error while deleting trek");
      }
    });
  }
}

  // ✅ Reset form state
  resetForm() {
    this.trek = { id: '', name: '', location: '', date: '', difficulty: '', price: '', itinerary: '' };
    this.selectedFile = null;
    this.isEditing = false;
    this.showForm = false;
  }
}
