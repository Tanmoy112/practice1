import { render, screen } from '@testing-library/react';
import App from './App';

test('renders app component', () => {
  render(<App />);
  const wrapper = screen.getByLabelText(/layered leaf shapes/i);
  expect(wrapper).toBeInTheDocument();
});
