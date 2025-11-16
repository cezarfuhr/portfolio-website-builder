import React, { useState } from 'react';
import styled from 'styled-components';
import { MultipleImageUpload } from '@components/Upload/MultipleImageUpload';
import { FiPlus, FiTrash2, FiChevronDown, FiChevronUp } from 'react-icons/fi';

interface ProjectsEditorProps {
  content: any;
  onChange: (content: any) => void;
}

export const ProjectsEditor: React.FC<ProjectsEditorProps> = ({
  content,
  onChange,
}) => {
  const [expandedProject, setExpandedProject] = useState<number | null>(0);
  const projects = content.projects || [];

  const handleTitleChange = (value: string) => {
    onChange({ ...content, title: value });
  };

  const handleAddProject = () => {
    const newProject = {
      id: `project-${Date.now()}`,
      title: '',
      description: '',
      images: [],
      tags: [],
      liveUrl: '',
      githubUrl: '',
      featured: false,
    };
    onChange({ ...content, projects: [...projects, newProject] });
    setExpandedProject(projects.length);
  };

  const handleUpdateProject = (index: number, field: string, value: any) => {
    const updatedProjects = projects.map((project: any, i: number) =>
      i === index ? { ...project, [field]: value } : project
    );
    onChange({ ...content, projects: updatedProjects });
  };

  const handleDeleteProject = (index: number) => {
    const updatedProjects = projects.filter((_: any, i: number) => i !== index);
    onChange({ ...content, projects: updatedProjects });
    if (expandedProject === index) {
      setExpandedProject(null);
    }
  };

  const handleTagsChange = (index: number, value: string) => {
    const tags = value.split(',').map((tag) => tag.trim()).filter(Boolean);
    handleUpdateProject(index, 'tags', tags);
  };

  return (
    <Container>
      <FormGroup>
        <Label>Título da Seção</Label>
        <Input
          type="text"
          value={content.title || ''}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="Projetos"
        />
      </FormGroup>

      <ProjectsList>
        {projects.map((project: any, index: number) => (
          <ProjectCard key={project.id}>
            <ProjectHeader onClick={() => setExpandedProject(expandedProject === index ? null : index)}>
              <ProjectTitle>
                {project.title || `Projeto ${index + 1}`}
              </ProjectTitle>
              <HeaderActions>
                <DeleteButton
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteProject(index);
                  }}
                  type="button"
                >
                  <FiTrash2 />
                </DeleteButton>
                {expandedProject === index ? <FiChevronUp /> : <FiChevronDown />}
              </HeaderActions>
            </ProjectHeader>

            {expandedProject === index && (
              <ProjectContent>
                <FormGroup>
                  <Label>Título do Projeto</Label>
                  <Input
                    type="text"
                    value={project.title}
                    onChange={(e) =>
                      handleUpdateProject(index, 'title', e.target.value)
                    }
                    placeholder="Nome do projeto"
                  />
                </FormGroup>

                <FormGroup>
                  <Label>Descrição</Label>
                  <Textarea
                    value={project.description}
                    onChange={(e) =>
                      handleUpdateProject(index, 'description', e.target.value)
                    }
                    placeholder="Descreva o projeto..."
                    rows={4}
                  />
                </FormGroup>

                <FormGroup>
                  <MultipleImageUpload
                    label="Imagens do Projeto"
                    value={project.images}
                    onChange={(urls) => handleUpdateProject(index, 'images', urls)}
                    maxImages={5}
                  />
                </FormGroup>

                <FormGroup>
                  <Label>Tags (separadas por vírgula)</Label>
                  <Input
                    type="text"
                    value={project.tags.join(', ')}
                    onChange={(e) => handleTagsChange(index, e.target.value)}
                    placeholder="React, TypeScript, Node.js"
                  />
                </FormGroup>

                <TwoColumns>
                  <FormGroup>
                    <Label>URL do Projeto</Label>
                    <Input
                      type="url"
                      value={project.liveUrl}
                      onChange={(e) =>
                        handleUpdateProject(index, 'liveUrl', e.target.value)
                      }
                      placeholder="https://projeto.com"
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label>GitHub URL</Label>
                    <Input
                      type="url"
                      value={project.githubUrl}
                      onChange={(e) =>
                        handleUpdateProject(index, 'githubUrl', e.target.value)
                      }
                      placeholder="https://github.com/user/repo"
                    />
                  </FormGroup>
                </TwoColumns>

                <FormGroup>
                  <CheckboxLabel>
                    <Checkbox
                      type="checkbox"
                      checked={project.featured}
                      onChange={(e) =>
                        handleUpdateProject(index, 'featured', e.target.checked)
                      }
                    />
                    Projeto em destaque
                  </CheckboxLabel>
                </FormGroup>
              </ProjectContent>
            )}
          </ProjectCard>
        ))}
      </ProjectsList>

      <AddButton onClick={handleAddProject} type="button">
        <FiPlus /> Adicionar Projeto
      </AddButton>
    </Container>
  );
};

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #374151;
`;

const Input = styled.input`
  padding: 10px 14px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: #667eea;
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

const Textarea = styled.textarea`
  padding: 10px 14px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
  resize: vertical;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: #667eea;
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

const ProjectsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ProjectCard = styled.div`
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  background: white;
`;

const ProjectHeader = styled.div`
  padding: 12px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  background: #f9fafb;
  transition: background 0.2s;

  &:hover {
    background: #f3f4f6;
  }
`;

const ProjectTitle = styled.div`
  font-weight: 500;
  color: #1f2937;
`;

const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const DeleteButton = styled.button`
  background: none;
  border: none;
  color: #ef4444;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  transition: color 0.2s;

  &:hover {
    color: #dc2626;
  }
`;

const ProjectContent = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  border-top: 1px solid #e5e7eb;
`;

const TwoColumns = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`;

const CheckboxLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #374151;
  cursor: pointer;
`;

const Checkbox = styled.input`
  width: 16px;
  height: 16px;
  cursor: pointer;
`;

const AddButton = styled.button`
  background: #667eea;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: background 0.2s;

  &:hover {
    background: #5568d3;
  }
`;
