import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

const ERRORS: Record<string, string> = {
  'auth/email-already-in-use': 'This email is already registered',
  'auth/invalid-credential': 'Wrong email or password',
  'auth/invalid-email': 'Invalid email address',
  'auth/weak-password': 'Password is too weak',
  'auth/too-many-requests': 'Too many attempts, try again later',
  'auth/network-request-failed': 'Network error, check your connection',
};

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
})
export class Login {
  router = inject(Router);

  form = inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  isRegister = false;
  error = signal('');

  toggleMode() {
    this.isRegister = !this.isRegister;
    this.error.set('');
  }

  async submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.error.set('');
    const { email, password } = this.form.getRawValue();
    const action = this.isRegister ? createUserWithEmailAndPassword : signInWithEmailAndPassword;

    try {
      await action(auth, email, password);
      this.router.navigate(['/']);
    } catch (err: any) {
      this.error.set(ERRORS[err.code] || 'Something went wrong');
    }
  }
}
