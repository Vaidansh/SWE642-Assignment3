export interface Survey {
  id?: number; // optional (db-generated)
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  email: string;
  dateOfSurvey: string; // ISO date string
  liked: string[]; // array of choices from checkboxes
  howHeard: 'friends' | 'television' | 'internet' | 'other';
  recommend: 'Very Likely' | 'Likely' | 'Unlikely';
  comments?: string;
}
