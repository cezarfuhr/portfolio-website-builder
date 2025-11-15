import React from 'react';
import styled from 'styled-components';
import { ImageUpload } from '@components/Upload/ImageUpload';

interface HeroEditorProps {
  content: any;
  onChange: (content: any) => void;
}

export const HeroEditor: React.FC<HeroEditorProps> = ({ content, onChange }) => {
  const handleChange = (field: string, value: any) => {
    onChange({ ...content, [field]: value });
  };

  return (
    <Container>
      <FormGroup>
        <Label>Título</Label>
        <Input
          type="text"
          value={content.title || ''}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder="Olá, eu sou [Seu Nome]"
        />
      </FormGroup>

      <FormGroup>
        <Label>Subtítulo</Label>
        <Input
          type="text"
          value={content.subtitle || ''}
          onChange={(e) => handleChange('subtitle', e.target.value)}
          placeholder="Desenvolvedor Full Stack"
        />
      </FormGroup>

      <FormGroup>
        <Label>Descrição</Label>
        <Textarea
          value={content.description || ''}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder="Criando experiências digitais incríveis"
          rows={3}
        />
      </FormGroup>

      <FormGroup>
        <ImageUpload
          label="Imagem de Fundo (Opcional)"
          value={content.backgroundImage}
          onChange={(url) => handleChange('backgroundImage', url)}
          onDelete={() => handleChange('backgroundImage', undefined)}
          aspectRatio="21/9"
        />
      </FormGroup>

      <FormGroup>
        <Label>Botão de Ação (CTA)</Label>
        <SubGroup>
          <SubInput
            type="text"
            value={content.cta?.text || ''}
            onChange={(e) =>
              handleChange('cta', { ...content.cta, text: e.target.value })
            }
            placeholder="Texto do botão"
          />
          <SubInput
            type="text"
            value={content.cta?.link || ''}
            onChange={(e) =>
              handleChange('cta', { ...content.cta, link: e.target.value })
            }
            placeholder="Link (ex: #projects)"
          />
        </SubGroup>
      </FormGroup>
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

const SubGroup = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
`;

const SubInput = styled(Input)``;
