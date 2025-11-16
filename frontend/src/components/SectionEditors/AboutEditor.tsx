import React from 'react';
import styled from 'styled-components';
import { ImageUpload } from '@components/Upload/ImageUpload';

interface AboutEditorProps {
  content: any;
  onChange: (content: any) => void;
}

export const AboutEditor: React.FC<AboutEditorProps> = ({ content, onChange }) => {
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
          placeholder="Sobre Mim"
        />
      </FormGroup>

      <FormGroup>
        <Label>Descrição</Label>
        <Textarea
          value={content.description || ''}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder="Conte sobre você, sua experiência e paixões..."
          rows={6}
        />
      </FormGroup>

      <FormGroup>
        <ImageUpload
          label="Foto de Perfil"
          value={content.image}
          onChange={(url) => handleChange('image', url)}
          onDelete={() => handleChange('image', undefined)}
          aspectRatio="1/1"
        />
      </FormGroup>

      <FormGroup>
        <Label>Email</Label>
        <Input
          type="email"
          value={content.email || ''}
          onChange={(e) => handleChange('email', e.target.value)}
          placeholder="seu@email.com"
        />
      </FormGroup>

      <FormGroup>
        <Label>Localização (Opcional)</Label>
        <Input
          type="text"
          value={content.location || ''}
          onChange={(e) => handleChange('location', e.target.value)}
          placeholder="São Paulo, Brasil"
        />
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
