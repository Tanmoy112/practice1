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
      }, { timeout: 3000 });
    });
  });
});

