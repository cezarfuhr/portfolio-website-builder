import React, { useState, useCallback } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import styled from 'styled-components';
import { Section } from '@types/index';
import { DraggableSection } from './DraggableSection';
import { SectionEditorModal } from '@components/SectionEditors/SectionEditorModal';
import { FiPlus } from 'react-icons/fi';

interface SectionEditorProps {
  sections: Section[];
  onUpdateSections: (sections: Section[]) => void;
}

export const SectionEditor: React.FC<SectionEditorProps> = ({
  sections,
  onUpdateSections,
}) => {
  const [editingSection, setEditingSection] = useState<Section | null>(null);

  const moveSection = useCallback(
    (dragIndex: number, hoverIndex: number) => {
      const newSections = [...sections];
      const [removed] = newSections.splice(dragIndex, 1);
      newSections.splice(hoverIndex, 0, removed);

      // Update order property
      const updatedSections = newSections.map((section, index) => ({
        ...section,
        order: index,
      }));

      onUpdateSections(updatedSections);
    },
    [sections, onUpdateSections]
  );

  const handleEdit = (section: Section) => {
    setEditingSection(section);
  };

  const handleSaveSection = (updatedSection: Section) => {
    const newSections = sections.map((s) =>
      s.id === updatedSection.id ? updatedSection : s
    );
    onUpdateSections(newSections);
  };

  const handleDelete = (sectionId: string) => {
    const newSections = sections.filter((s) => s.id !== sectionId);
    onUpdateSections(newSections);
  };

  const handleToggleVisibility = (sectionId: string) => {
    const newSections = sections.map((s) =>
      s.id === sectionId ? { ...s, visible: !s.visible } : s
    );
    onUpdateSections(newSections);
  };

  const handleAddSection = () => {
    const newSection: Section = {
      id: `section-${Date.now()}`,
      type: 'custom',
      order: sections.length,
      visible: true,
      content: {},
    };
    onUpdateSections([...sections, newSection]);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <Container>
        <Header>
          <Title>Seções do Portfólio</Title>
          <AddButton onClick={handleAddSection}>
            <FiPlus /> Adicionar Seção
          </AddButton>
        </Header>

        {sections.length === 0 ? (
          <EmptyState>
            <EmptyIcon>📝</EmptyIcon>
            <EmptyText>Nenhuma seção ainda</EmptyText>
            <EmptySubtext>
              Clique em "Adicionar Seção" para começar
            </EmptySubtext>
          </EmptyState>
        ) : (
          <SectionsList>
            {sections.map((section, index) => (
              <DraggableSection
                key={section.id}
                section={section}
                index={index}
                moveSection={moveSection}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onToggleVisibility={handleToggleVisibility}
              />
            ))}
          </SectionsList>
        )}

        {editingSection && (
          <SectionEditorModal
            section={editingSection}
            onSave={handleSaveSection}
            onClose={() => setEditingSection(null)}
          />
        )}
      </Container>
    </DndProvider>
  );
};

const Container = styled.div`
  background: #F9FAFB;
  border-radius: 12px;
  padding: 24px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const Title = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #1F2937;
  margin: 0;
`;

const AddButton = styled.button`
  background: #3B82F6;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: background 0.2s;

  &:hover {
    background: #2563EB;
  }

  svg {
    font-size: 16px;
  }
`;

const SectionsList = styled.div`
  /* Sections will be rendered here */
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
`;

const EmptyIcon = styled.div`
  font-size: 48px;
  margin-bottom: 16px;
`;

const EmptyText = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: #1F2937;
  margin-bottom: 8px;
`;

const EmptySubtext = styled.div`
  font-size: 14px;
  color: #6B7280;
`;
