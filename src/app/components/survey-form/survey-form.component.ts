import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
  FormArray,
  FormControl,
} from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SurveyService } from '../../services/survey.service';
import { Survey } from '../../models/survey';

@Component({
  selector: 'app-survey-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './survey-form.component.html',
  styleUrls: ['./survey-form.component.css'],
})
export class SurveyFormComponent implements OnInit {
  surveyForm!: FormGroup;
  likedOptions = [
    'students',
    'location',
    'campus',
    'atmosphere',
    'dorm rooms',
    'sports',
  ];
  howHeardOptions = ['friends', 'television', 'internet', 'other'];
  recommendOptions = ['Very Likely', 'Likely', 'Unlikely'];

  submitting = false;
  successMessage = '';
  errorMessage = '';

  constructor(private fb: FormBuilder, private srv: SurveyService) {}

  ngOnInit(): void {
    this.surveyForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      street: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zip: ['', Validators.required],
      phone: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      dateOfSurvey: ['', Validators.required],
      liked: this.buildLikedControls(),
      howHeard: ['', Validators.required],
      recommend: ['', Validators.required],
      comments: [''],
    });
  }

  // Create a FormArray containing FormControl<boolean> elements
  private buildLikedControls(): FormArray {
    const arr = this.likedOptions.map(() => new FormControl<boolean>(false));
    return new FormArray(arr);
  }

  // Typed getter for the FormArray
  get likedArray(): FormArray {
    return this.surveyForm.get('liked') as FormArray;
  }

  // Provide a typed array of FormControl so template typing is clean
  get likedControls(): FormControl<boolean>[] {
    return this.likedArray.controls as FormControl<boolean>[];
  }

  onSubmit() {
    if (this.surveyForm.invalid) {
      this.surveyForm.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    const fv = this.surveyForm.value;
    const likedSelected = this.likedOptions.filter((_, i) => fv.liked[i]);

    const payload: Survey = {
      firstName: fv.firstName,
      lastName: fv.lastName,
      street: fv.street,
      city: fv.city,
      state: fv.state,
      zip: fv.zip,
      phone: fv.phone,
      email: fv.email,
      dateOfSurvey: fv.dateOfSurvey,
      liked: likedSelected,
      howHeard: fv.howHeard,
      recommend: fv.recommend,
      comments: fv.comments,
    };

    this.srv.create(payload).subscribe({
      next: () => {
        this.submitting = false;
        this.successMessage = 'Survey submitted successfully!';
        this.surveyForm.reset();
        this.surveyForm.setControl('liked', this.buildLikedControls());
      },
      error: (err) => {
        this.submitting = false;
        this.errorMessage =
          'Failed to submit survey. Check backend connection.';
        console.error(err);
      },
    });
  }

  onCancel() {
    this.surveyForm.reset();
    this.surveyForm.setControl('liked', this.buildLikedControls());
  }
}
