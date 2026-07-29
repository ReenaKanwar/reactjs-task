import { useState } from 'react';
import { useApp } from '../context/AppContext';
import './UserForm.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/users';

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  mobile: '',
  address: '',
  loginId: '',
  password: '',
  confirmPassword: '',
  city: '',
  state: '',
  country: '',
  pincode: '',
};

function validate(form) {
  const errors = {};
  if (!form.firstName.trim()) errors.firstName = 'First name is required';
  if (!form.lastName.trim()) errors.lastName = 'Last name is required';
  if (!form.email.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Invalid email';
  if (!form.mobile.trim()) errors.mobile = 'Mobile is required';
  else if (!/^\d{10}$/.test(form.mobile)) errors.mobile = 'Mobile must be 10 digits';
  if (!form.loginId.trim()) errors.loginId = 'Login ID is required';
  if (!form.password) errors.password = 'Password is required';
  else if (form.password.length < 6) errors.password = 'Min 6 characters';
  if (form.password !== form.confirmPassword) errors.confirmPassword = 'Passwords do not match';
  if (!form.city.trim()) errors.city = 'City is required';
  if (!form.state.trim()) errors.state = 'State is required';
  if (!form.country.trim()) errors.country = 'Country is required';
  if (form.pincode && !/^\d{6}$/.test(form.pincode)) errors.pincode = 'Pincode must be 6 digits';
  return errors;
}

function UserForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useApp();

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          mobile: form.mobile,
          address: `${form.address}, ${form.city}, ${form.state}, ${form.country} - ${form.pincode}`,
          loginId: form.loginId,
          password: form.password,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast('User registered successfully!', 'success');
        setForm(initialForm);
        setErrors({});
      } else {
        showToast(data.message || 'Registration failed', 'error');
      }
    } catch {
      showToast('Could not connect to server. Check backend is running.', 'warning');
    } finally {
      setSubmitting(false);
    }
  }

  function Field({ name, label, type = 'text', placeholder }) {
    return (
      <div className="field">
        <label htmlFor={name}>{label}</label>
        <input
          id={name}
          name={name}
          type={type}
          value={form[name]}
          onChange={handleChange}
          placeholder={placeholder || label}
          className={errors[name] ? 'error-input' : ''}
        />
        {errors[name] && <span className="field-error">{errors[name]}</span>}
      </div>
    );
  }

  return (
    <div className="form-page">
      <div className="form-card">
        <div className="form-header">
          <h1>Create Account</h1>
          <p>Fill in the details below to register</p>
        </div>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-section">
            <h3>Personal Info</h3>
            <div className="form-row">
              <Field name="firstName" label="First Name" />
              <Field name="lastName" label="Last Name" />
            </div>
            <Field name="email" label="Email Address" type="email" />
            <Field name="mobile" label="Mobile Number" type="tel" placeholder="10-digit number" />
            <Field name="address" label="Street Address" />
          </div>

          <div className="form-section">
            <h3>Location</h3>
            <div className="form-row">
              <Field name="city" label="City" />
              <Field name="state" label="State" />
            </div>
            <div className="form-row">
              <Field name="country" label="Country" />
              <Field name="pincode" label="Pincode" />
            </div>
          </div>

          <div className="form-section">
            <h3>Login Credentials</h3>
            <Field name="loginId" label="Login ID" placeholder="Unique username" />
            <div className="form-row">
              <Field name="password" label="Password" type="password" />
              <Field name="confirmPassword" label="Confirm Password" type="password" />
            </div>
          </div>

          <button type="submit" className="submit-btn" disabled={submitting}>
            {submitting ? 'Registering...' : 'Register'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default UserForm;
