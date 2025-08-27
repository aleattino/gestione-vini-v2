import { render, screen } from '@testing-library/react';
import App from './App';

test('renders statistics title', () => {
  render(<App />);
  const titleElement = screen.getByText(/Statistiche/i);
  expect(titleElement).toBeInTheDocument();
});
