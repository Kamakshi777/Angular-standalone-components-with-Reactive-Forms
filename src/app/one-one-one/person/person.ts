import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-person',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './person.html',
  styleUrl: './person.css',
})
export class Person {

  personForm!: FormGroup;
  persons: any[] = [];
  editIndex: number | null = null;

  constructor(private fb: FormBuilder) {
    this.personForm = this.fb.group({
      name: ['', Validators.required],
      age: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],

      // One-to-One Address
      address: this.fb.group({
        street: ['', Validators.required],
        city: ['', Validators.required],
        pincode: ['', Validators.required]
      })
    });
  }

  submitForm() {
    if (this.personForm.valid) {
      if (this.editIndex === null) {
        this.persons.push(this.personForm.value);
      } else {
        this.persons[this.editIndex] = this.personForm.value;
        this.editIndex = null;
      }
      this.personForm.reset();
    }
  }

  editPerson(index: number) {
    this.editIndex = index;
    this.personForm.patchValue(this.persons[index]);
  }
}
