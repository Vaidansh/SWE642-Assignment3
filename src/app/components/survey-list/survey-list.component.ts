import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SurveyService } from '../../services/survey.service';
import { Survey } from '../../models/survey';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-survey-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './survey-list.component.html',
  styleUrls: ['./survey-list.component.css'],
})
export class SurveyListComponent implements OnInit {
  surveys: Survey[] = [];
  loading = false;
  error = '';

  constructor(private srv: SurveyService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.loading = true;
    this.srv.getAll().subscribe({
      next: (data) => {
        this.surveys = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load surveys';
        this.loading = false;
        console.error(err);
      },
    });
  }

  delete(s: Survey) {
    if (!s.id) return;
    if (!confirm(`Delete survey from ${s.firstName} ${s.lastName}?`)) return;
    this.srv.delete(s.id).subscribe({
      next: () => this.load(),
      error: (err) => {
        this.error = 'Delete failed';
        console.error(err);
      },
    });
  }

  edit(s: Survey) {
    alert(
      'Edit is not implemented yet. I can add edit/update flow if you want.'
    );
  }
}
