import React from 'react';
import styled from 'styled-components';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

interface SkillsEditorProps {
  content: any;
  onChange: (content: any) => void;
}

export const SkillsEditor: React.FC<SkillsEditorProps> = ({
  content,
  onChange,
}) => {
  const skills = content.skills || [];

  const handleTitleChange = (value: string) => {
    onChange({ ...content, title: value });
  };

  const handleAddSkill = () => {
    const newSkill = {
      name: '',
      level: 50,
    };
    onChange({ ...content, skills: [...skills, newSkill] });
  };

  const handleUpdateSkill = (index: number, field: string, value: any) => {
    const updatedSkills = skills.map((skill: any, i: number) =>
      i === index ? { ...skill, [field]: value } : skill
    );
    onChange({ ...content, skills: updatedSkills });
  };

  const handleDeleteSkill = (index: number) => {
    const updatedSkills = skills.filter((_: any, i: number) => i !== index);
    onChange({ ...content, skills: updatedSkills });
  };

  return (
    <Container>
      <FormGroup>
        <Label>Título da Seção</Label>
        <Input
          type="text"
          value={content.title || ''}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="Habilidades"
        />
      </FormGroup>

      <SkillsList>
        {skills.map((skill: any, index: number) => (
          <SkillCard key={index}>
            <SkillInput>
              <Input
                type="text"
                value={skill.name}
                onChange={(e) =>
                  handleUpdateSkill(index, 'name', e.target.value)
                }
                placeholder="Nome da habilidade"
              />
            </SkillInput>

            <SliderContainer>
              <SliderLabel>
                Nível: <strong>{skill.level}%</strong>
              </SliderLabel>
              <Slider
                type="range"
                min="0"
                max="100"
                value={skill.level}
                onChange={(e) =>
                  handleUpdateSkill(index, 'level', parseInt(e.target.value))
                }
              />
              <ProgressBar>
                <ProgressFill $level={skill.level} />
              </ProgressBar>
            </SliderContainer>

            <DeleteButton
              onClick={() => handleDeleteSkill(index)}
              type="button"
            >
              <FiTrash2 />
            </DeleteButton>
          </SkillCard>
        ))}
      </SkillsList>

      <AddButton onClick={handleAddSkill} type="button">
        <FiPlus /> Adicionar Habilidade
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

const SkillsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const SkillCard = styled.div`
  padding: 16px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: white;
  display: grid;
  grid-template-columns: 1fr 2fr auto;
  gap: 12px;
  align-items: center;
`;

const SkillInput = styled.div``;

const SliderContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const SliderLabel = styled.div`
  font-size: 12px;
  color: #6b7280;
`;

const Slider = styled.input`
  width: 100%;
  height: 6px;
  border-radius: 3px;
  background: #e5e7eb;
  outline: none;
  -webkit-appearance: none;

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #667eea;
    cursor: pointer;
  }

  &::-moz-range-thumb {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #667eea;
    cursor: pointer;
    border: none;
  }
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 8px;
  background: #e5e7eb;
  border-radius: 4px;
  overflow: hidden;
`;

const ProgressFill = styled.div<{ $level: number }>`
  height: 100%;
  width: ${(props) => props.$level}%;
  background: linear-gradient(90deg, #667eea, #764ba2);
  transition: width 0.3s ease;
`;

const DeleteButton = styled.button`
  background: none;
  border: none;
  color: #ef4444;
  cursor: pointer;
  padding: 8px;
  display: flex;
  align-items: center;
  transition: color 0.2s;
  font-size: 18px;

  &:hover {
    color: #dc2626;
  }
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
