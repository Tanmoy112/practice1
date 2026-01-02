import { render, screen } from '@testing-library/react';
import App from './App';

test('renders app component with ApiComponent', () => {
  render(<App />);
  const heading = screen.getByText(/react testing practice/i);
  expect(heading).toBeInTheDocument();
  
  const apiComponent = screen.getByTestId('api-component');
  expect(apiComponent).toBeInTheDocument();
});
