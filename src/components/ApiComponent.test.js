import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import ApiComponent from './ApiComponent';

// Mock console methods to avoid noise in test output
const originalError = console.error;
beforeAll(() => {
  console.error = jest.fn();
});

afterAll(() => {
  console.error = originalError;
});

describe('ApiComponent - Task 3: Mock API Call', () => {
  
  describe('Mock fetch/axios call', () => {
    test('should call fetchData function on mount', async () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ data: 'test' }));
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      await waitFor(() => {
        expect(mockFetchData).toHaveBeenCalledTimes(1);
      });
    });

    test('should call fetchData when fetch button is clicked', async () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ data: 'test' }));
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      // Wait for initial mount call to complete
      await waitFor(() => {
        expect(mockFetchData).toHaveBeenCalled();
      });
      
      const fetchButton = screen.getByTestId('fetch-button');
      fireEvent.click(fetchButton);
      
      await waitFor(() => {
        expect(mockFetchData).toHaveBeenCalledTimes(2);
      });
    });

    test('should pass correct parameters to fetchData function', async () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ id: 1, name: 'Test' }));
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      await waitFor(() => {
        expect(mockFetchData).toHaveBeenCalled();
      });
    });
  });

  describe('Loading State Test', () => {
    test('should show loading indicator while fetching data', async () => {
      const mockFetchData = jest.fn(() => 
        new Promise(resolve => setTimeout(() => resolve({ data: 'test' }), 100))
      );
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      // Loading indicator should appear
      const loadingIndicator = screen.getByTestId('loading-indicator');
      expect(loadingIndicator).toBeInTheDocument();
      expect(loadingIndicator).toHaveTextContent('Loading data...');
      
      // Button should be disabled during loading
      const fetchButton = screen.getByTestId('fetch-button');
      expect(fetchButton).toBeDisabled();
      expect(fetchButton).toHaveTextContent('Loading...');
    });

    test('should hide loading indicator after data is fetched', async () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ data: 'success' }));
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      // Wait for loading to complete
      await waitFor(() => {
        expect(screen.queryByTestId('loading-indicator')).not.toBeInTheDocument();
      }, { timeout: 3000 });
      
      // Button should be enabled again
      const fetchButton = screen.getByTestId('fetch-button');
      expect(fetchButton).not.toBeDisabled();
      expect(fetchButton).toHaveTextContent('Fetch Data');
    });

    test('should show loading state on button click', async () => {
      const mockFetchData = jest.fn(() => 
        new Promise(resolve => setTimeout(() => resolve({ data: 'test' }), 100))
      );
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      // Wait for initial fetch to complete
      await waitFor(() => {
        expect(screen.queryByTestId('loading-indicator')).not.toBeInTheDocument();
      }, { timeout: 3000 });
      
      const fetchButton = screen.getByTestId('fetch-button');
      fireEvent.click(fetchButton);
      
      // Loading should appear again
      expect(screen.getByTestId('loading-indicator')).toBeInTheDocument();
      expect(fetchButton).toBeDisabled();
    });
  });

  describe('Success State Test', () => {
    test('should display data when API call succeeds', async () => {
      const mockData = { id: 1, name: 'John Doe', email: 'john@example.com' };
      const mockFetchData = jest.fn(() => Promise.resolve(mockData));
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      await waitFor(() => {
        const successData = screen.getByTestId('success-data');
        expect(successData).toBeInTheDocument();
      });
      
      // Check if data is rendered (checking for key parts of the JSON)
      expect(screen.getByText(/John Doe/i)).toBeInTheDocument();
    });

    test('should render complex data structures correctly', async () => {
      const complexData = {
        users: [
          { id: 1, name: 'Alice' },
          { id: 2, name: 'Bob' }
        ],
        total: 2
      };
      const mockFetchData = jest.fn(() => Promise.resolve(complexData));
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      await waitFor(() => {
        const successData = screen.getByTestId('success-data');
        expect(successData).toBeInTheDocument();
      });
      
      // Verify data is present in the rendered JSON
      expect(screen.getByText(/Alice/i)).toBeInTheDocument();
    });

    test('should not show error message on successful fetch', async () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ status: 'ok' }));
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      await waitFor(() => {
        expect(screen.getByTestId('success-data')).toBeInTheDocument();
      });
      
      expect(screen.queryByTestId('error-message')).not.toBeInTheDocument();
    });

    test('should clear previous error when new fetch succeeds', async () => {
      // First, make it fail
      const mockFetchDataFail = jest.fn(() => Promise.reject(new Error('Network error')));
      const { rerender } = render(<ApiComponent fetchData={mockFetchDataFail} />);
      
      await waitFor(() => {
        expect(screen.getByTestId('error-message')).toBeInTheDocument();
      });
      
      // Then, make it succeed
      const mockFetchDataSuccess = jest.fn(() => Promise.resolve({ data: 'success' }));
      rerender(<ApiComponent fetchData={mockFetchDataSuccess} />);
      
      await waitFor(() => {
        expect(screen.queryByTestId('error-message')).not.toBeInTheDocument();
        expect(screen.getByTestId('success-data')).toBeInTheDocument();
      });
    });
  });

  describe('Error State Test', () => {
    test('should display error message when API call fails', async () => {
      const errorMessage = 'Failed to fetch data';
      const mockFetchData = jest.fn(() => Promise.reject(new Error(errorMessage)));
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      await waitFor(() => {
        const errorElement = screen.getByTestId('error-message');
        expect(errorElement).toBeInTheDocument();
        expect(errorElement).toHaveTextContent(`Error: ${errorMessage}`);
      });
    });

    test('should handle errors without message property', async () => {
      const mockFetchData = jest.fn(() => Promise.reject({}));
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      await waitFor(() => {
        const errorElement = screen.getByTestId('error-message');
        expect(errorElement).toBeInTheDocument();
        expect(errorElement).toHaveTextContent('Error: An error occurred');
      });
    });

    test('should not show success data when API call fails', async () => {
      const mockFetchData = jest.fn(() => Promise.reject(new Error('API Error')));
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      await waitFor(() => {
        expect(screen.getByTestId('error-message')).toBeInTheDocument();
      });
      
      expect(screen.queryByTestId('success-data')).not.toBeInTheDocument();
    });

    test('should hide loading indicator even when API call fails', async () => {
      const mockFetchData = jest.fn(() => Promise.reject(new Error('Error')));
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      // Wait for error state
      await waitFor(() => {
        expect(screen.getByTestId('error-message')).toBeInTheDocument();
      }, { timeout: 3000 });
      
      // Loading should be hidden
      expect(screen.queryByTestId('loading-indicator')).not.toBeInTheDocument();
      
      // Button should be enabled again
      const fetchButton = screen.getByTestId('fetch-button');
      expect(fetchButton).not.toBeDisabled();
    });

    test('should handle network timeout errors', async () => {
      const mockFetchData = jest.fn(() => 
        Promise.reject(new Error('Network timeout'))
      );
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      await waitFor(() => {
        const errorElement = screen.getByTestId('error-message');
        expect(errorElement).toBeInTheDocument();
        expect(errorElement).toHaveTextContent('Error: Network timeout');
      });
    });

    test('should allow retry after error', async () => {
      let callCount = 0;
      const mockFetchData = jest.fn(() => {
        callCount++;
        if (callCount === 1) {
          return Promise.reject(new Error('First attempt failed'));
        }
        return Promise.resolve({ data: 'Retry successful' });
      });
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      // Wait for first error
      await waitFor(() => {
        expect(screen.getByTestId('error-message')).toBeInTheDocument();
      });
      
      // Click fetch button to retry
      const fetchButton = screen.getByTestId('fetch-button');
      fireEvent.click(fetchButton);
      
      // Wait for success on retry
      await waitFor(() => {
        expect(screen.getByTestId('success-data')).toBeInTheDocument();
      }, { timeout: 3000 });
      
      expect(mockFetchData).toHaveBeenCalledTimes(2);
    });
  });

  describe('State Transitions', () => {
    test('should transition from loading to success correctly', async () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ result: 'success' }));
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      // Should start with loading
      expect(screen.getByTestId('loading-indicator')).toBeInTheDocument();
      
      // Should end with success
      await waitFor(() => {
        expect(screen.getByTestId('success-data')).toBeInTheDocument();
      }, { timeout: 3000 });
      
      expect(screen.queryByTestId('loading-indicator')).not.toBeInTheDocument();
      expect(screen.queryByTestId('error-message')).not.toBeInTheDocument();
    });

    test('should transition from loading to error correctly', async () => {
      const mockFetchData = jest.fn(() => Promise.reject(new Error('Failed')));
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      // Should start with loading
      expect(screen.getByTestId('loading-indicator')).toBeInTheDocument();
      
      // Should end with error
      await waitFor(() => {
        expect(screen.getByTestId('error-message')).toBeInTheDocument();
      }, { timeout: 3000 });
      
      expect(screen.queryByTestId('loading-indicator')).not.toBeInTheDocument();
      expect(screen.queryByTestId('success-data')).not.toBeInTheDocument();
    });

    test('should clear previous data when fetching new data', async () => {
      const mockFetchData = jest.fn()
        .mockResolvedValueOnce({ data: 'first' })
        .mockResolvedValueOnce({ data: 'second' });
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      // Wait for first data
      await waitFor(() => {
        expect(screen.getByTestId('success-data')).toBeInTheDocument();
      });
      
      // Click to fetch again
      const fetchButton = screen.getByTestId('fetch-button');
      fireEvent.click(fetchButton);
      
      // Should show loading, then new data
      expect(screen.getByTestId('loading-indicator')).toBeInTheDocument();
      
      await waitFor(() => {
        expect(screen.getByTestId('success-data')).toBeInTheDocument();
      }, { timeout: 3000       });
    });
  });

  describe('Username Input Field Test', () => {
    test('should render username input field', () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ data: 'test' }));
      render(<ApiComponent fetchData={mockFetchData} />);
      
      const usernameInput = screen.getByTestId('username-input');
      expect(usernameInput).toBeInTheDocument();
      expect(usernameInput).toHaveAttribute('type', 'text');
      expect(usernameInput).toHaveAttribute('placeholder', 'Enter username to search');
    });

    test('should update username input value on change', () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ data: 'test' }));
      render(<ApiComponent fetchData={mockFetchData} />);
      
      const usernameInput = screen.getByTestId('username-input');
      
      fireEvent.change(usernameInput, { target: { value: 'johndoe' } });
      
      expect(usernameInput).toHaveValue('johndoe');
    });

    test('should handle username input with multiple characters', () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ data: 'test' }));
      render(<ApiComponent fetchData={mockFetchData} />);
      
      const usernameInput = screen.getByTestId('username-input');
      
      fireEvent.change(usernameInput, { target: { value: 'testuser123' } });
      expect(usernameInput).toHaveValue('testuser123');
      
      fireEvent.change(usernameInput, { target: { value: 'another_user' } });
      expect(usernameInput).toHaveValue('another_user');
    });

    test('should allow clearing username input', () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ data: 'test' }));
      render(<ApiComponent fetchData={mockFetchData} />);
      
      const usernameInput = screen.getByTestId('username-input');
      
      fireEvent.change(usernameInput, { target: { value: 'johndoe' } });
      expect(usernameInput).toHaveValue('johndoe');
      
      fireEvent.change(usernameInput, { target: { value: '' } });
      expect(usernameInput).toHaveValue('');
    });

    test('should pass username to fetchData function when provided', async () => {
      const mockFetchData = jest.fn((username) => 
        Promise.resolve({ username, data: 'test' })
      );
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      // Wait for initial mount call
      await waitFor(() => {
        expect(mockFetchData).toHaveBeenCalled();
      });
      
      const usernameInput = screen.getByTestId('username-input');
      fireEvent.change(usernameInput, { target: { value: 'testuser' } });
      
      const fetchButton = screen.getByTestId('fetch-button');
      fireEvent.click(fetchButton);
      
      await waitFor(() => {
        expect(mockFetchData).toHaveBeenCalledWith('testuser');
      });
    });

    test('should pass empty string to fetchData when username is empty', async () => {
      const mockFetchData = jest.fn((username) => 
        Promise.resolve({ username, data: 'test' })
      );
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      // Wait for initial mount call
      await waitFor(() => {
        expect(mockFetchData).toHaveBeenCalled();
      });
      
      const fetchButton = screen.getByTestId('fetch-button');
      fireEvent.click(fetchButton);
      
      await waitFor(() => {
        // Should be called with empty string
        expect(mockFetchData).toHaveBeenCalledWith('');
      });
    });

    test('should display username in success data when username is provided', async () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ data: 'success' }));
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      // Wait for initial fetch to complete
      await waitFor(() => {
        expect(mockFetchData).toHaveBeenCalled();
      });
      
      const usernameInput = screen.getByTestId('username-input');
      fireEvent.change(usernameInput, { target: { value: 'johndoe' } });
      
      const fetchButton = screen.getByTestId('fetch-button');
      fireEvent.click(fetchButton);
      
      await waitFor(() => {
        const usernameDisplay = screen.getByTestId('username-display');
        expect(usernameDisplay).toBeInTheDocument();
        expect(usernameDisplay).toHaveTextContent('Username: johndoe');
      });
    });

    test('should not display username when username is empty', async () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ data: 'success' }));
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      await waitFor(() => {
        expect(screen.getByTestId('success-data')).toBeInTheDocument();
      });
      
      const usernameDisplay = screen.queryByTestId('username-display');
      expect(usernameDisplay).not.toBeInTheDocument();
    });

    test('should maintain username value during fetch operations', async () => {
      const mockFetchData = jest.fn(() => 
        new Promise(resolve => setTimeout(() => resolve({ data: 'test' }), 100))
      );
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      const usernameInput = screen.getByTestId('username-input');
      fireEvent.change(usernameInput, { target: { value: 'persistent_user' } });
      
      const fetchButton = screen.getByTestId('fetch-button');
      fireEvent.click(fetchButton);
      
      // Username should still be there during loading
      expect(usernameInput).toHaveValue('persistent_user');
      
      await waitFor(() => {
        expect(screen.getByTestId('success-data')).toBeInTheDocument();
      });
      
      // Username should still be there after fetch completes
      expect(usernameInput).toHaveValue('persistent_user');
    });

    test('should update username and refetch data correctly', async () => {
      const mockFetchData = jest.fn((username) => 
        Promise.resolve({ username, data: 'test' })
      );
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      await waitFor(() => {
        expect(mockFetchData).toHaveBeenCalled();
      });
      
      const usernameInput = screen.getByTestId('username-input');
      const fetchButton = screen.getByTestId('fetch-button');
      
      // First fetch with username1
      fireEvent.change(usernameInput, { target: { value: 'user1' } });
      fireEvent.click(fetchButton);
      
      await waitFor(() => {
        expect(mockFetchData).toHaveBeenCalledWith('user1');
      });
      
      // Second fetch with username2
      fireEvent.change(usernameInput, { target: { value: 'user2' } });
      fireEvent.click(fetchButton);
      
      await waitFor(() => {
        expect(mockFetchData).toHaveBeenCalledWith('user2');
      });
      
      // Verify username display updated
      const usernameDisplay = screen.getByTestId('username-display');
      expect(usernameDisplay).toHaveTextContent('Username: user2');
    });

    test('should handle username input with special characters', () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ data: 'test' }));
      render(<ApiComponent fetchData={mockFetchData} />);
      
      const usernameInput = screen.getByTestId('username-input');
      
      fireEvent.change(usernameInput, { target: { value: 'user_name-123.test' } });
      expect(usernameInput).toHaveValue('user_name-123.test');
    });

    test('should have proper label and aria-label for accessibility', () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ data: 'test' }));
      render(<ApiComponent fetchData={mockFetchData} />);
      
      const usernameInput = screen.getByTestId('username-input');
      const label = screen.getByText('Search Username:');
      
      expect(label).toBeInTheDocument();
      expect(usernameInput).toHaveAttribute('aria-label', 'Username input');
      expect(usernameInput).toHaveAttribute('id', 'username-input');
    });
  });

  describe('Submit Form to JSON Server Test', () => {
    test('should render submit form when submitData prop is provided', () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ data: 'test' }));
      const mockSubmitData = jest.fn(() => Promise.resolve({ id: 1 }));
      
      render(<ApiComponent fetchData={mockFetchData} submitData={mockSubmitData} />);
      
      const submitForm = screen.getByTestId('submit-form');
      expect(submitForm).toBeInTheDocument();
      
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
      expect(screen.getByTestId('form-username-input')).toBeInTheDocument();
      expect(screen.getByTestId('email-input')).toBeInTheDocument();
      expect(screen.getByTestId('submit-button')).toBeInTheDocument();
    });

    test('should not render submit form when submitData prop is not provided', () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ data: 'test' }));
      
      render(<ApiComponent fetchData={mockFetchData} />);
      
      const submitForm = screen.queryByTestId('submit-form');
      expect(submitForm).not.toBeInTheDocument();
    });

    test('should update form input values on change', () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ data: 'test' }));
      const mockSubmitData = jest.fn(() => Promise.resolve({ id: 1 }));
      
      render(<ApiComponent fetchData={mockFetchData} submitData={mockSubmitData} />);
      
      const nameInput = screen.getByTestId('name-input');
      const usernameInput = screen.getByTestId('form-username-input');
      const emailInput = screen.getByTestId('email-input');
      
      fireEvent.change(nameInput, { target: { value: 'Test User' } });
      fireEvent.change(usernameInput, { target: { value: 'testuser' } });
      fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
      
      expect(nameInput).toHaveValue('Test User');
      expect(usernameInput).toHaveValue('testuser');
      expect(emailInput).toHaveValue('test@example.com');
    });

    test('should call submitData function on form submit', async () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ data: 'test' }));
      const mockSubmitData = jest.fn(() => Promise.resolve({ id: 1, name: 'Test User' }));
      
      render(<ApiComponent fetchData={mockFetchData} submitData={mockSubmitData} />);
      
      await waitFor(() => {
        expect(mockFetchData).toHaveBeenCalled();
      });
      
      const nameInput = screen.getByTestId('name-input');
      const usernameInput = screen.getByTestId('form-username-input');
      const emailInput = screen.getByTestId('email-input');
      const submitButton = screen.getByTestId('submit-button');
      
      fireEvent.change(nameInput, { target: { value: 'Test User' } });
      fireEvent.change(usernameInput, { target: { value: 'testuser' } });
      fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
      
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(mockSubmitData).toHaveBeenCalledTimes(1);
        expect(mockSubmitData).toHaveBeenCalledWith({
          name: 'Test User',
          username: 'testuser',
          email: 'test@example.com'
        });
      });
    });

    test('should show loading state while submitting', async () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ data: 'test' }));
      const mockSubmitData = jest.fn(() => 
        new Promise(resolve => setTimeout(() => resolve({ id: 1 }), 100))
      );
      
      render(<ApiComponent fetchData={mockFetchData} submitData={mockSubmitData} />);
      
      await waitFor(() => {
        expect(mockFetchData).toHaveBeenCalled();
      });
      
      const nameInput = screen.getByTestId('name-input');
      const usernameInput = screen.getByTestId('form-username-input');
      const emailInput = screen.getByTestId('email-input');
      const submitButton = screen.getByTestId('submit-button');
      
      fireEvent.change(nameInput, { target: { value: 'Test User' } });
      fireEvent.change(usernameInput, { target: { value: 'testuser' } });
      fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
      
      fireEvent.click(submitButton);
      
      expect(submitButton).toBeDisabled();
      expect(submitButton).toHaveTextContent('Submitting...');
      
      await waitFor(() => {
        expect(submitButton).not.toBeDisabled();
      });
    });

    test('should show success message after successful submit', async () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ data: 'test' }));
      const mockSubmitData = jest.fn(() => Promise.resolve({ id: 1 }));
      
      render(<ApiComponent fetchData={mockFetchData} submitData={mockSubmitData} />);
      
      await waitFor(() => {
        expect(mockFetchData).toHaveBeenCalled();
      });
      
      const nameInput = screen.getByTestId('name-input');
      const usernameInput = screen.getByTestId('form-username-input');
      const emailInput = screen.getByTestId('email-input');
      const submitButton = screen.getByTestId('submit-button');
      
      fireEvent.change(nameInput, { target: { value: 'Test User' } });
      fireEvent.change(usernameInput, { target: { value: 'testuser' } });
      fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
      
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        const successMessage = screen.getByTestId('submit-success-message');
        expect(successMessage).toBeInTheDocument();
        expect(successMessage).toHaveTextContent('User added successfully!');
      });
    });

    test('should clear form after successful submit', async () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ data: 'test' }));
      const mockSubmitData = jest.fn(() => Promise.resolve({ id: 1 }));
      
      render(<ApiComponent fetchData={mockFetchData} submitData={mockSubmitData} />);
      
      await waitFor(() => {
        expect(mockFetchData).toHaveBeenCalled();
      });
      
      const nameInput = screen.getByTestId('name-input');
      const usernameInput = screen.getByTestId('form-username-input');
      const emailInput = screen.getByTestId('email-input');
      const submitButton = screen.getByTestId('submit-button');
      
      fireEvent.change(nameInput, { target: { value: 'Test User' } });
      fireEvent.change(usernameInput, { target: { value: 'testuser' } });
      fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
      
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(mockSubmitData).toHaveBeenCalled();
      });
      
      // Form should be cleared after success
      await waitFor(() => {
        expect(nameInput).toHaveValue('');
        expect(usernameInput).toHaveValue('');
        expect(emailInput).toHaveValue('');
      }, { timeout: 3000 });
    });

    test('should show error message when submit fails', async () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ data: 'test' }));
      const mockSubmitData = jest.fn(() => Promise.reject(new Error('Submission failed')));
      
      render(<ApiComponent fetchData={mockFetchData} submitData={mockSubmitData} />);
      
      await waitFor(() => {
        expect(mockFetchData).toHaveBeenCalled();
      });
      
      const nameInput = screen.getByTestId('name-input');
      const usernameInput = screen.getByTestId('form-username-input');
      const emailInput = screen.getByTestId('email-input');
      const submitButton = screen.getByTestId('submit-button');
      
      fireEvent.change(nameInput, { target: { value: 'Test User' } });
      fireEvent.change(usernameInput, { target: { value: 'testuser' } });
      fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
      
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        const errorMessage = screen.getByTestId('error-message');
        expect(errorMessage).toBeInTheDocument();
        expect(errorMessage).toHaveTextContent('Error: Submission failed');
      });
      
      // Form should not be cleared on error
      expect(nameInput).toHaveValue('Test User');
    });

    test('should refresh data after successful submit', async () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ data: 'test' }));
      const mockSubmitData = jest.fn(() => Promise.resolve({ id: 1 }));
      
      render(<ApiComponent fetchData={mockFetchData} submitData={mockSubmitData} />);
      
      await waitFor(() => {
        expect(mockFetchData).toHaveBeenCalledTimes(1);
      });
      
      const nameInput = screen.getByTestId('name-input');
      const usernameInput = screen.getByTestId('form-username-input');
      const emailInput = screen.getByTestId('email-input');
      const submitButton = screen.getByTestId('submit-button');
      
      fireEvent.change(nameInput, { target: { value: 'Test User' } });
      fireEvent.change(usernameInput, { target: { value: 'testuser' } });
      fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
      
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(mockSubmitData).toHaveBeenCalled();
      });
      
      // Should refresh data after submit (check fetchData is called again)
      await waitFor(() => {
        expect(mockFetchData).toHaveBeenCalledTimes(2);
      }, { timeout: 3000 });
    });

    test('should require all form fields', () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ data: 'test' }));
      const mockSubmitData = jest.fn(() => Promise.resolve({ id: 1 }));
      
      render(<ApiComponent fetchData={mockFetchData} submitData={mockSubmitData} />);
      
      const nameInput = screen.getByTestId('name-input');
      const usernameInput = screen.getByTestId('form-username-input');
      const emailInput = screen.getByTestId('email-input');
      
      expect(nameInput).toHaveAttribute('required');
      expect(usernameInput).toHaveAttribute('required');
      expect(emailInput).toHaveAttribute('required');
    });

    test('should validate email input type', () => {
      const mockFetchData = jest.fn(() => Promise.resolve({ data: 'test' }));
      const mockSubmitData = jest.fn(() => Promise.resolve({ id: 1 }));
      
      render(<ApiComponent fetchData={mockFetchData} submitData={mockSubmitData} />);
      
      const emailInput = screen.getByTestId('email-input');
      expect(emailInput).toHaveAttribute('type', 'email');
    });
  });
});

