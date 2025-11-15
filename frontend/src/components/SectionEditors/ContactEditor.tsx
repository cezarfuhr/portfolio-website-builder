import React from 'react';
import styled from 'styled-components';

interface ContactEditorProps {
  content: any;
  onChange: (content: any) => void;
}

export const ContactEditor: React.FC<ContactEditorProps> = ({
  content,
  onChange,
}) => {
  const handleChange = (field: string, value: any) => {
    onChange({ ...content, [field]: value });
  };

  const handleSocialChange = (platform: string, value: string) => {
    onChange({
      ...content,
      social: { ...content.social, [platform]: value },
    });
  };

  return (
    <Container>
      <FormGroup>
        <Label>Título</Label>
        <Input
          type="text"
          value={content.title || ''}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder="Entre em Contato"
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
        <Label>Telefone (Opcional)</Label>
        <Input
          type="tel"
          value={content.phone || ''}
          onChange={(e) => handleChange('phone', e.target.value)}
          placeholder="+55 (11) 99999-9999"
        />
      </FormGroup>

      <Divider />

      <SectionTitle>Redes Sociais</SectionTitle>

      <FormGroup>
        <Label>GitHub</Label>
        <Input
          type="url"
          value={content.social?.github || ''}
          onChange={(e) => handleSocialChange('github', e.target.value)}
          placeholder="https://github.com/seu-usuario"
        />
      </FormGroup>

      <FormGroup>
        <Label>LinkedIn</Label>
        <Input
          type="url"
          value={content.social?.linkedin || ''}
          onChange={(e) => handleSocialChange('linkedin', e.target.value)}
          placeholder="https://linkedin.com/in/seu-usuario"
        />
      </FormGroup>

      <FormGroup>
        <Label>Twitter</Label>
        <Input
          type="url"
          value={content.social?.twitter || ''}
          onChange={(e) => handleSocialChange('twitter', e.target.value)}
          placeholder="https://twitter.com/seu-usuario"
        />
      </FormGroup>

      <FormGroup>
        <Label>Instagram</Label>
        <Input
          type="url"
          value={content.social?.instagram || ''}
          onChange={(e) => handleSocialChange('instagram', e.target.value)}
          placeholder="https://instagram.com/seu-usuario"
        />
      </FormGroup>

      <FormGroup>
        <Label>Website</Label>
        <Input
          type="url"
          value={content.social?.website || ''}
          onChange={(e) => handleSocialChange('website', e.target.value)}
          placeholder="https://seu-website.com"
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

const Divider = styled.div`
  height: 1px;
  background: #e5e7eb;
  margin: 8px 0;
`;

const SectionTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
`;
