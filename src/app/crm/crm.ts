import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';

const PHONE = /^\+\d{9,11}$/;

@Component({
  selector: 'app-crm',
  imports: [ReactiveFormsModule],
  templateUrl: './crm.html',
})
export class Crm {
  fb = inject(FormBuilder);
  router = inject(Router);
  user = auth.currentUser;

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(30)]],
    code: ['', Validators.pattern(/^\d+$/)],
    vatCode: ['', Validators.pattern(/^(LT)?\d+$/)],
    address: [''],
    email: ['', [Validators.required, Validators.email, Validators.pattern(/^.+@.+\..+$/)]],
    phone: ['', Validators.pattern(PHONE)],
    contacts: this.fb.array([this.createContact()]),
  });

  get contacts() {
    return this.form.controls.contacts;
  }

  createContact() {
    return this.fb.nonNullable.group({
      firstName: [''],
      lastName: [''],
      position: [''],
      phone: ['', Validators.pattern(PHONE)],
    });
  }

  addContact() {
    this.contacts.push(this.createContact());
  }

  removeContact(index: number) {
    this.contacts.removeAt(index);
  }

  invalid(control: AbstractControl) {
    return control.invalid && control.touched;
  }

  register() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    console.log(this.form.getRawValue());
  }

  async logout() {
    await signOut(auth);
    this.router.navigate(['/login']);
  }
}
