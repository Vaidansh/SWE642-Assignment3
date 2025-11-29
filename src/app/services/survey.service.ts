import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Survey } from '../models/survey';

@Injectable({
  providedIn: 'root',
})
export class SurveyService {
  // adjust if your backend uses a different base path
  private baseUrl = '/api/surveys';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Survey[]> {
    return this.http.get<Survey[]>(this.baseUrl);
  }

  get(id: number): Observable<Survey> {
    return this.http.get<Survey>(`${this.baseUrl}/${id}`);
  }

  create(survey: Survey): Observable<Survey> {
    return this.http.post<Survey>(this.baseUrl, survey);
  }

  update(id: number, survey: Survey): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, survey);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
