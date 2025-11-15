import React, { useState, useRef } from 'react';
import styled from 'styled-components';
import { FiUpload, FiX, FiImage } from 'react-icons/fi';
import api from '@services/api';
import { toast } from 'react-toastify';

interface ImageUploadProps {
  value?: string;
  onChange: (url: string) => void;
  onDelete?: () => void;
  label?: string;
  aspectRatio?: string;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
  value,
  onChange,
  onDelete,
  label = 'Upload Image',
  aspectRatio = '16/9',
}) => {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(value);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Apenas imagens são permitidas');
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Imagem muito grande. Tamanho máximo: 5MB');
      return;
    }

    setUploading(true);

    try {
      const response = await api.uploadImage(file);
      const imageUrl = response.data.url;

      setPreview(imageUrl);
      onChange(imageUrl);
      toast.success('Imagem enviada com sucesso!');
    } catch (error) {
      // Error handled by API service
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = () => {
    setPreview(undefined);
    if (onDelete) onDelete();
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <Container>
      {label && <Label>{label}</Label>}

      <UploadArea $hasImage={!!preview} $aspectRatio={aspectRatio}>
        {preview ? (
          <>
            <PreviewImage src={preview} alt="Preview" />
            <DeleteButton onClick={handleDelete} type="button">
              <FiX />
            </DeleteButton>
          </>
        ) : (
          <UploadButton onClick={handleClick} type="button" disabled={uploading}>
            {uploading ? (
              <UploadingText>Enviando...</UploadingText>
            ) : (
              <>
                <FiUpload size={32} />
                <UploadText>
                  Clique para fazer upload
                  <br />
                  <SmallText>PNG, JPG até 5MB</SmallText>
                </UploadText>
              </>
            )}
          </UploadButton>
        )}

        <HiddenInput
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
        />
      </UploadArea>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
`;

const Label = styled.label`
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  margin-bottom: 8px;
`;

const UploadArea = styled.div<{ $hasImage: boolean; $aspectRatio: string }>`
  position: relative;
  width: 100%;
  aspect-ratio: ${(props) => props.$aspectRatio};
  border: 2px dashed ${(props) => (props.$hasImage ? 'transparent' : '#d1d5db')};
  border-radius: 8px;
  overflow: hidden;
  background: ${(props) => (props.$hasImage ? 'transparent' : '#f9fafb')};
  transition: all 0.2s;

  &:hover {
    border-color: ${(props) => (props.$hasImage ? 'transparent' : '#667eea')};
    background: ${(props) => (props.$hasImage ? 'transparent' : '#f3f4f6')};
  }
`;

const UploadButton = styled.button`
  width: 100%;
  height: 100%;
  border: none;
  background: transparent;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: #6b7280;
  transition: color 0.2s;

  &:hover:not(:disabled) {
    color: #667eea;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

const UploadText = styled.div`
  text-align: center;
  font-size: 14px;
`;

const SmallText = styled.span`
  font-size: 12px;
  color: #9ca3af;
`;

const UploadingText = styled.div`
  font-size: 14px;
  color: #667eea;
`;

const PreviewImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const DeleteButton = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: rgba(0, 0, 0, 0.8);
  }

  svg {
    font-size: 18px;
  }
`;

const HiddenInput = styled.input`
  display: none;
`;
