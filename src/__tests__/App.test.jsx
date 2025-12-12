import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from '../src/App';

describe('Kanban Board Tests', () => {
  it('renders Kanban Board title', () => {
    render(<App />);
    expect(screen.getByText('Kanban Board')).toBeInTheDocument();
  });

  it('renders three columns', () => {
    render(<App />);
    expect(screen.getByText('To Do')).toBeInTheDocument();
    expect(screen.getByText('In Progress')).toBeInTheDocument();
    expect(screen.getByText('Done')).toBeInTheDocument();
  });

  it('displays initial tasks', () => {
    render(<App />);
    expect(screen.getByText('Design database schema')).toBeInTheDocument();
    expect(screen.getByText('Implement authentication')).toBeInTheDocument();
  });

  it('can add a new task', () => {
    render(<App />);
    const addButtons = screen.getAllByText('Add a task');
    fireEvent.click(addButtons[0]);
    
    const titleInput = screen.getByPlaceholderText('Task title...');
    fireEvent.change(titleInput, { target: { value: 'New Test Task' } });
    
    const submitButton = screen.getByText('Add Task');
    fireEvent.click(submitButton);
    
    expect(screen.getByText('New Test Task')).toBeInTheDocument();
  });

  it('can delete a task', () => {
    window.confirm = vi.fn(() => true);
    render(<App />);
    
    const deleteButtons = screen.getAllByTitle('Delete task');
    fireEvent.click(deleteButtons[0]);
    
    expect(window.confirm).toHaveBeenCalled();
  });
});