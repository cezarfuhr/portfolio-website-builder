import React from 'react';
import styled from 'styled-components';
import { Section } from '@types/index';
import { FiX } from 'react-icons/fi';
import { HeroEditor } from './HeroEditor';
import { AboutEditor } from './AboutEditor';
import { ProjectsEditor } from './ProjectsEditor';
import { SkillsEditor } from './SkillsEditor';
import { ContactEditor } from './ContactEditor';

interface SectionEditorModalProps {
  section: Section;
  onSave: (section: Section) => void;
  onClose: () => void;
}

export const SectionEditorModal: React.FC<SectionEditorModalProps> = ({
  section,
  onSave,
  onClose,
}) => {
  const [editedSection, setEditedSection] = React.useState<Section>(section);

  const handleContentChange = (content: any) => {
    setEditedSection({ ...editedSection, content });
  };

  const handleSave = () => {
    onSave(editedSection);
    onClose();
  };

  const renderEditor = () => {
    switch (section.type) {
      case 'hero':
        return (
          <HeroEditor
            content={editedSection.content}
            onChange={handleContentChange}
          />
        );
      case 'about':
        return (
          <AboutEditor
            content={editedSection.content}
            onChange={handleContentChange}
          />
        );
      case 'projects':
        return (
          <ProjectsEditor
            content={editedSection.content}
            onChange={handleContentChange}
          />
        );
      case 'skills':
        return (
          <SkillsEditor
            content={editedSection.content}
            onChange={handleContentChange}
          />
        );
      case 'contact':
        return (
          <ContactEditor
            content={editedSection.content}
            onChange={handleContentChange}
          />
        );
      default:
        return (
          <DefaultEditor>
            <p>Editor customizado em desenvolvimento</p>
            <pre>{JSON.stringify(editedSection.content, null, 2)}</pre>
          </DefaultEditor>
        );
    }
  };

  return (
    <Overlay onClick={onClose}>
      <Modal onClick={(e) => e.stopPropagation()}>
        <Header>
          <Title>
            Editar Seção: <SectionType>{section.type}</SectionType>
          </Title>
          <CloseButton onClick={onClose}>
            <FiX />
          </CloseButton>
        </Header>

        <Content>{renderEditor()}</Content>

        <Footer>
          <CancelButton onClick={onClose}>Cancelar</CancelButton>
          <SaveButton onClick={handleSave}>Salvar Alterações</SaveButton>
        </Footer>
      </Modal>
    </Overlay>
  );
};

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
`;

const Modal = styled.div`
  background: white;
  border-radius: 12px;
  width: 100%;
  max-width: 700px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
`;

const Header = styled.div`
  padding: 20px 24px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Title = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
`;

const SectionType = styled.span`
  color: #667eea;
  text-transform: capitalize;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  color: #6b7280;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  font-size: 24px;
  transition: color 0.2s;

  &:hover {
    color: #1f2937;
  }
`;

const Content = styled.div`
  padding: 24px;
  overflow-y: auto;
  flex: 1;
`;

const Footer = styled.div`
  padding: 16px 24px;
  border-top: 1px solid #e5e7eb;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
`;

const CancelButton = styled.button`
  background: white;
  color: #374151;
  border: 1px solid #d1d5db;
  padding: 10px 20px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #f9fafb;
  }
`;

const SaveButton = styled.button`
  background: #667eea;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #5568d3;
  }
`;

const DefaultEditor = styled.div`
  p {
    margin-bottom: 12px;
    color: #6b7280;
  }

  pre {
    background: #f9fafb;
    padding: 12px;
    border-radius: 6px;
    overflow-x: auto;
    font-size: 12px;
  }
`;
