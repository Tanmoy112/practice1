import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ButtonComponent from './ButtonComponent';

describe('ButtonComponent - Task 1: Unit Tests', () => {
  
  describe('Button Click Test', () => {
    test('should update state when button is clicked', () => {
      render(<ButtonComponent />);
      
      const button = screen.getByTestId('test-button');
      const clickedMessage = screen.queryByTestId('clicked-message');
      
      // Initially, clicked message should not be visible
      expect(clickedMessage).not.toBeInTheDocument();
      
      // Click the button
      fireEvent.click(button);
      
      // After click, message should appear
      const messageAfterClick = screen.getByTestId('clicked-message');
      expect(messageAfterClick).toBeInTheDocument();
      expect(messageAfterClick).toHaveTextContent('Button was clicked 1 time!');
    });

    test('should increment count on multiple clicks', () => {
      render(<ButtonComponent />);
      
      const button = screen.getByTestId('test-button');
      
      // Click multiple times
      fireEvent.click(button);
      fireEvent.click(button);
      fireEvent.click(button);
      
      const message = screen.getByTestId('clicked-message');
      expect(message).toHaveTextContent('Button was clicked 3 times!');
    });

    test('should handle button click with correct text', () => {
      render(<ButtonComponent label="Custom Button" />);
      
      const button = screen.getByTestId('test-button');
      expect(button).toHaveTextContent('Custom Button');
      
      fireEvent.click(button);
      expect(screen.getByTestId('clicked-message')).toBeInTheDocument();
    });
  });

  describe('Conditional Rendering Test', () => {
    test('should not show clicked message initially', () => {
      render(<ButtonComponent />);
      
      const clickedMessage = screen.queryByTestId('clicked-message');
      expect(clickedMessage).not.toBeInTheDocument();
    });

    test('should show clicked message after button click', () => {
      render(<ButtonComponent />);
      
      const button = screen.getByTestId('test-button');
      fireEvent.click(button);
      
      const clickedMessage = screen.getByTestId('clicked-message');
      expect(clickedMessage).toBeInTheDocument();
    });

    test('should conditionally show props message when showMessage is true', () => {
      render(
        <ButtonComponent 
          showMessage={true} 
          message="This is a test message" 
        />
      );
      
      const propsMessage = screen.getByTestId('props-message');
      expect(propsMessage).toBeInTheDocument();
      expect(propsMessage).toHaveTextContent('This is a test message');
    });

    test('should not show props message when showMessage is false', () => {
      render(
        <ButtonComponent 
          showMessage={false} 
          message="This should not appear" 
        />
      );
      
      const propsMessage = screen.queryByTestId('props-message');
      expect(propsMessage).not.toBeInTheDocument();
    });

    test('should conditionally show danger indicator for danger variant', () => {
      render(<ButtonComponent variant="danger" />);
      
      const dangerIndicator = screen.getByTestId('danger-indicator');
      expect(dangerIndicator).toBeInTheDocument();
      expect(dangerIndicator).toHaveTextContent('⚠️');
    });

    test('should not show danger indicator for other variants', () => {
      render(<ButtonComponent variant="primary" />);
      
      const dangerIndicator = screen.queryByTestId('danger-indicator');
      expect(dangerIndicator).not.toBeInTheDocument();
    });
  });

  describe('Props-based Rendering Test', () => {
    test('should render with default label when no label prop is provided', () => {
      render(<ButtonComponent />);
      
      const button = screen.getByTestId('test-button');
      expect(button).toHaveTextContent('Click Me');
    });

    test('should render with custom label prop', () => {
      render(<ButtonComponent label="Submit Form" />);
      
      const button = screen.getByTestId('test-button');
      expect(button).toHaveTextContent('Submit Form');
    });

    test('should apply correct variant class based on props', () => {
      const { rerender } = render(<ButtonComponent variant="primary" />);
      
      let button = screen.getByTestId('test-button');
      expect(button).toHaveClass('btn-primary');
      
      rerender(<ButtonComponent variant="danger" />);
      button = screen.getByTestId('test-button');
      expect(button).toHaveClass('btn-danger');
      
      rerender(<ButtonComponent variant="success" />);
      button = screen.getByTestId('test-button');
      expect(button).toHaveClass('btn-success');
    });

    test('should render props message when both showMessage and message are provided', () => {
      render(
        <ButtonComponent 
          showMessage={true}
          message="Hello from props!"
        />
      );
      
      const propsMessage = screen.getByTestId('props-message');
      expect(propsMessage).toHaveTextContent('Hello from props!');
    });

    test('should handle multiple props together', () => {
      render(
        <ButtonComponent 
          label="Custom Label"
          variant="danger"
          showMessage={true}
          message="Multi-prop test"
        />
      );
      
      const button = screen.getByTestId('test-button');
      expect(button).toHaveTextContent('Custom Label');
      expect(button).toHaveClass('btn-danger');
      
      const propsMessage = screen.getByTestId('props-message');
      expect(propsMessage).toHaveTextContent('Multi-prop test');
      
      const dangerIndicator = screen.getByTestId('danger-indicator');
      expect(dangerIndicator).toBeInTheDocument();
    });
  });
});

