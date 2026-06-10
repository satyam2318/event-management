import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import RSVPForm from '../../src/components/RSVPForm';

describe('RSVPForm', () => {
  it('shows validation errors for empty fields', async () => {
    render(<RSVPForm eventId="test-event" />);
    fireEvent.click(screen.getByText('Submit RSVP'));
    await waitFor(() => {
      expect(screen.getByText('Name is required')).toBeInTheDocument();
      expect(screen.getByText('Email is required')).toBeInTheDocument();
    });
  });

  it('submits form with valid data', async () => {
    const mockOnSuccess = jest.fn();
    render(<RSVPForm eventId="test-event" onSuccess={mockOnSuccess} />);
    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'john@example.com' } });
    fireEvent.click(screen.getByText('Submit RSVP'));
    await waitFor(() => expect(mockOnSuccess).toHaveBeenCalled());
  });
});
