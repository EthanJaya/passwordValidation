import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, ReactiveFormsModule],
})
export class RegisterPage {
  form = this.fb.group(
    {
      nombres: ['', [Validators.required, Validators.minLength(3)]],
      apellidos: ['', [Validators.required, Validators.minLength(3)]],


      correo: ['', [Validators.required, Validators.email, this.gmailValidator]],

      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmarPassword: ['', [Validators.required]],
    },
    { validators: [this.passwordsIgualesValidator] }
  );

  constructor(private fb: FormBuilder) {}


  gmailValidator(control: AbstractControl): ValidationErrors | null {
    const value = (control.value || '').toString().trim().toLowerCase();
    if (!value) return null;
    return value.endsWith('@gmail.com') ? null : { noEsGmail: true };
  }

  
  passwordsIgualesValidator(control: AbstractControl): ValidationErrors | null {
    const pass = control.get('password')?.value;
    const confirm = control.get('confirmarPassword')?.value;
    if (!pass || !confirm) return null;
    return pass === confirm ? null : { passwordsNoCoinciden: true };
  }

  get nombres() { return this.form.get('nombres'); }
  get apellidos() { return this.form.get('apellidos'); }
  get correo() { return this.form.get('correo'); }
  get password() { return this.form.get('password'); }
  get confirmarPassword() { return this.form.get('confirmarPassword'); }

  registrar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    console.log('✅ Registro OK:', this.form.value);
  }
}
