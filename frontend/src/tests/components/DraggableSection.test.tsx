import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { DraggableSection } from '@components/DragDrop/DraggableSection';
import { Section } from '@types/index';

const mockSection: Section = {
  id: 'section-1',
  type: 'hero',
  order: 0,
  visible: true,
  content: {
    title: 'Test Section',
    subtitle: 'Test Subtitle',
  },
};

const mockProps = {
  section: mockSection,
  index: 0,
  moveSection: vi.fn(),
  onEdit: vi.fn(),
  onDelete: vi.fn(),
  onToggleVisibility: vi.fn(),
};

describe('DraggableSection', () => {
  it('should render section with correct type', () => {
    render(
      <DndProvider backend={HTML5Backend}>
        <DraggableSection {...mockProps} />
      </DndProvider>
    );

    expect(screen.getByText('hero')).toBeInTheDocument();
  });

  it('should display section order', () => {
    render(
      <DndProvider backend={HTML5Backend}>
        <DraggableSection {...mockProps} />
      </DndProvider>
    );

    expect(screen.getByText('Posição: 1')).toBeInTheDocument();
  });

  it('should render action buttons', () => {
    render(
      <DndProvider backend={HTML5Backend}>
        <DraggableSection {...mockProps} />
      </DndProvider>
    );

    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(3); // visibility, edit, delete
  });
});
