import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

// Mock the Analytics component
jest.mock('@vercel/analytics/react', () => ({
  Analytics: () => null
}));

test('renders hero title', () => {
  render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
  const titleElement = screen.getByText(/Expert Tyre Repairs/i);
  expect(titleElement).toBeInTheDocument();
});
