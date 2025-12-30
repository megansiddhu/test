import { render, screen } from '@testing-library/react';
import Calendar from './Calendar';

describe('Calendar Component', () => {
  test('renders the correct month and year', () => {
    const date = new Date(2020, 2, 23); // March 23, 2020
    render(<Calendar date={date} />);
    
    expect(screen.getByText('March 2020')).toBeInTheDocument();
  });

  test('renders all day headers', () => {
    const date = new Date(2020, 2, 23);
    render(<Calendar date={date} />);
    
    const dayHeaders = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
    dayHeaders.forEach(day => {
      expect(screen.getByText(day)).toBeInTheDocument();
    });
  });

  test('renders the correct number of days for the month', () => {
    const date = new Date(2020, 2, 23); // March has 31 days
    render(<Calendar date={date} />);
    
    // Check that day 31 exists
    expect(screen.getByText('31')).toBeInTheDocument();
  });

  test('highlights the correct date', () => {
    const date = new Date(2020, 2, 23); // March 23, 2020
    const { container } = render(<Calendar date={date} />);
    
    const highlightedDay = container.querySelector('.bg-gray-700');
    expect(highlightedDay).toHaveTextContent('23');
  });

  test('handles different months correctly', () => {
    const date = new Date(2022, 9, 3); // October 3, 2022
    render(<Calendar date={date} />);
    
    expect(screen.getByText('October 2022')).toBeInTheDocument();
    
    const highlightedDay = screen.getByText('3').closest('div');
    expect(highlightedDay).toHaveClass('bg-gray-700');
  });

  test('handles leap year February correctly', () => {
    const date = new Date(2020, 1, 15); // February 15, 2020 (leap year)
    render(<Calendar date={date} />);
    
    expect(screen.getByText('February 2020')).toBeInTheDocument();
    expect(screen.getByText('29')).toBeInTheDocument(); // Leap year has 29 days
  });

  test('handles non-leap year February correctly', () => {
    const date = new Date(2021, 1, 15); // February 15, 2021 (not leap year)
    render(<Calendar date={date} />);
    
    expect(screen.queryByText('29')).not.toBeInTheDocument();
    expect(screen.getByText('28')).toBeInTheDocument();
  });
});