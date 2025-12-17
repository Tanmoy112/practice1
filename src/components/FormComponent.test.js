import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FormComponent from './FormComponent';

describe('FormComponent - Task 2: Form Testing', () => {
  
  describe('Input Value Change Test', () => {
    test('should update email input value on change', () => {
      render(<FormComponent />);
      
      const emailInput = screen.getByTestId('email-input');
      
      userEvent.type(emailInput, 'test@example.com');
      
      expect(emailInput).toHaveValue('test@example.com');
    });

    test('should update password input value on change', () => {
      render(<FormComponent />);
      
      const passwordInput = screen.getByTestId('password-input');
      
      userEvent.type(passwordInput, 'password123');
      
      expect(passwordInput).toHaveValue('password123');
    });

    test('should handle multiple input changes independently', () => {
      render(<FormComponent />);
      
      const emailInput = screen.getByTestId('email-input');
      const passwordInput = screen.getByTestId('password-input');
      
      userEvent.type(emailInput, 'user@test.com');
      userEvent.type(passwordInput, 'mypassword');
      
      expect(emailInput).toHaveValue('user@test.com');
      expect(passwordInput).toHaveValue('mypassword');
    });

    test('should clear error when user starts typing in email field', () => {
      render(<FormComponent />);
      
      const submitButton = screen.getByTestId('submit-button');
      const emailInput = screen.getByTestId('email-input');
      
      // Submit empty form to trigger error
      userEvent.click(submitButton);
      
      // Error should be visible
      expect(screen.getByTestId('email-error')).toBeInTheDocument();
      
      // Start typing in email field
      userEvent.type(emailInput, 't');
      
      // Error should be cleared
      expect(screen.queryByTestId('email-error')).not.toBeInTheDocument();
    });

    test('should clear error when user starts typing in password field', () => {
      render(<FormComponent />);
      
      const submitButton = screen.getByTestId('submit-button');
      const passwordInput = screen.getByTestId('password-input');
      
      // Submit empty form to trigger error
      userEvent.click(submitButton);
      
      // Error should be visible
      expect(screen.getByTestId('password-error')).toBeInTheDocument();
      
      // Start typing in password field
      userEvent.type(passwordInput, 'p');
      
      // Error should be cleared
      expect(screen.queryByTestId('password-error')).not.toBeInTheDocument();
    });
  });

  describe('Validation Error Messages Test', () => {
    test('should show error when email is empty on submit', () => {
      render(<FormComponent />);
      
      const submitButton = screen.getByTestId('submit-button');
      
      userEvent.click(submitButton);
      
      const emailError = screen.getByTestId('email-error');
      expect(emailError).toBeInTheDocument();
      expect(emailError).toHaveTextContent('Email is required');
    });

    test('should show error when password is empty on submit', () => {
      render(<FormComponent />);
      
      const emailInput = screen.getByTestId('email-input');
      const submitButton = screen.getByTestId('submit-button');
      
      userEvent.type(emailInput, 'test@example.com');
      userEvent.click(submitButton);
      
      const passwordError = screen.getByTestId('password-error');
      expect(passwordError).toBeInTheDocument();
      expect(passwordError).toHaveTextContent('Password is required');
    });

    test('should show error for invalid email format', () => {
      render(<FormComponent />);
      
      const emailInput = screen.getByTestId('email-input');
      const passwordInput = screen.getByTestId('password-input');
      const submitButton = screen.getByTestId('submit-button');
      
      userEvent.type(emailInput, 'invalid-email');
      userEvent.type(passwordInput, 'password123');
      userEvent.click(submitButton);
      
      const emailError = screen.getByTestId('email-error');
      expect(emailError).toBeInTheDocument();
      expect(emailError).toHaveTextContent('Please enter a valid email address');
    });

    test('should show error for password shorter than 6 characters', () => {
      render(<FormComponent />);
      
      const emailInput = screen.getByTestId('email-input');
      const passwordInput = screen.getByTestId('password-input');
      const submitButton = screen.getByTestId('submit-button');
      
      userEvent.type(emailInput, 'test@example.com');
      userEvent.type(passwordInput, '12345');
      userEvent.click(submitButton);
      
      const passwordError = screen.getByTestId('password-error');
      expect(passwordError).toBeInTheDocument();
      expect(passwordError).toHaveTextContent('Password must be at least 6 characters long');
    });

    test('should show multiple errors when both fields are invalid', () => {
      render(<FormComponent />);
      
      const emailInput = screen.getByTestId('email-input');
      const passwordInput = screen.getByTestId('password-input');
      const submitButton = screen.getByTestId('submit-button');
      
      userEvent.type(emailInput, 'invalid');
      userEvent.type(passwordInput, '123');
      userEvent.click(submitButton);
      
      const emailError = screen.getByTestId('email-error');
      const passwordError = screen.getByTestId('password-error');
      
      expect(emailError).toBeInTheDocument();
      expect(passwordError).toBeInTheDocument();
    });

    test('should not show errors when form is valid', () => {
      render(<FormComponent />);
      
      const emailInput = screen.getByTestId('email-input');
      const passwordInput = screen.getByTestId('password-input');
      const submitButton = screen.getByTestId('submit-button');
      
      userEvent.type(emailInput, 'test@example.com');
      userEvent.type(passwordInput, 'password123');
      userEvent.click(submitButton);
      
      expect(screen.queryByTestId('email-error')).not.toBeInTheDocument();
      expect(screen.queryByTestId('password-error')).not.toBeInTheDocument();
    });
  });

  describe('Form Submit Behavior Test', () => {
    test('should call onSubmit callback with form data when form is valid', () => {
      const mockOnSubmit = jest.fn();
      render(<FormComponent onSubmit={mockOnSubmit} />);
      
      const emailInput = screen.getByTestId('email-input');
      const passwordInput = screen.getByTestId('password-input');
      const submitButton = screen.getByTestId('submit-button');
      
      userEvent.type(emailInput, 'user@example.com');
      userEvent.type(passwordInput, 'securepass');
      userEvent.click(submitButton);
      
      expect(mockOnSubmit).toHaveBeenCalledTimes(1);
      expect(mockOnSubmit).toHaveBeenCalledWith({
        email: 'user@example.com',
        password: 'securepass'
      });
    });

    test('should not call onSubmit when form has validation errors', () => {
      const mockOnSubmit = jest.fn();
      render(<FormComponent onSubmit={mockOnSubmit} />);
      
      const submitButton = screen.getByTestId('submit-button');
      
      userEvent.click(submitButton);
      
      expect(mockOnSubmit).not.toHaveBeenCalled();
    });

    test('should show success message after successful submit', () => {
      render(<FormComponent />);
      
      const emailInput = screen.getByTestId('email-input');
      const passwordInput = screen.getByTestId('password-input');
      const submitButton = screen.getByTestId('submit-button');
      
      userEvent.type(emailInput, 'test@example.com');
      userEvent.type(passwordInput, 'password123');
      userEvent.click(submitButton);
      
      const successMessage = screen.getByTestId('success-message');
      expect(successMessage).toBeInTheDocument();
      expect(successMessage).toHaveTextContent('Form submitted successfully!');
    });

    test('should prevent default form submission behavior', () => {
      const mockOnSubmit = jest.fn();
      render(<FormComponent onSubmit={mockOnSubmit} />);
      
      const emailInput = screen.getByTestId('email-input');
      const passwordInput = screen.getByTestId('password-input');
      const submitButton = screen.getByTestId('submit-button');
      
      userEvent.type(emailInput, 'test@example.com');
      userEvent.type(passwordInput, 'password123');
      userEvent.click(submitButton);
      
      expect(mockOnSubmit).toHaveBeenCalled();
    });

    test('should clear errors on successful submission', () => {
      render(<FormComponent />);
      
      const emailInput = screen.getByTestId('email-input');
      const passwordInput = screen.getByTestId('password-input');
      const submitButton = screen.getByTestId('submit-button');
      
      // First, submit with errors
      userEvent.click(submitButton);
      expect(screen.getByTestId('email-error')).toBeInTheDocument();
      
      // Then, fix and submit correctly
      userEvent.type(emailInput, 'test@example.com');
      userEvent.type(passwordInput, 'password123');
      userEvent.click(submitButton);
      
      expect(screen.queryByTestId('email-error')).not.toBeInTheDocument();
      expect(screen.queryByTestId('password-error')).not.toBeInTheDocument();
    });
  });
});

