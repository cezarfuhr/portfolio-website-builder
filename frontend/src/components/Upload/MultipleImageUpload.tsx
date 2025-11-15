import React, { useState, useRef } from 'react';
import styled from 'styled-components';
import { FiUpload, FiX } from 'react-icons/fi';
import api from '@services/api';
import { toast } from 'react-toastify';

interface MultipleImageUploadProps {
  value: string[];
  onChange: (urls: string[]) => void;
  label?: string;
  maxImages?: number;
}

export const MultipleImageUpload: React.FC<MultipleImageUploadProps> = ({
  value = [],
  onChange,
  label = 'Upload Images',
  maxImages = 10,
}) => {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    // Check max images
    if (value.length + files.length > maxImages) {
      toast.error(`Máximo de ${maxImages} imagens permitidas`);
      return;
    }

    // Validate files
    const invalidFiles = files.filter(
      (file) => !file.type.startsWith('image/') || file.size > 5 * 1024 * 1024
    );

    if (invalidFiles.length > 0) {
      toast.error('Algumas imagens são inválidas (tipo ou tamanho)');
      return;
    }

    setUploading(true);

    try {
      const response = await api.uploadMultipleImages(files);
      const newUrls = response.data.map((img: any) => img.url);

      onChange([...value, ...newUrls]);
      toast.success(`${newUrls.length} imagens enviadas com sucesso!`);
    } catch (error) {
      // Error handled by API service
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDelete = (index: number) => {
    const newValue = value.filter((_, i) => i !== index);
    onChange(newValue);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <Container>
      {label && <Label>{label}</Label>}

      <Grid>
        {value.map((url, index) => (
          <ImageCard key={index}>
            <Image src={url} alt={`Image ${index + 1}`} />
            <DeleteButton onClick={() => handleDelete(index)} type="button">
              <FiX />
            </DeleteButton>
          </ImageCard>
        ))}

        {value.length < maxImages && (
          <UploadCard onClick={handleClick} disabled={uploading}>
            {uploading ? (
              <UploadingText>Enviando...</UploadingText>
            ) : (
              <>
                <FiUpload size={24} />
                <UploadText>
                  Adicionar
                  <br />
                  <SmallText>{maxImages - value.length} restantes</SmallText>
                </UploadText>
              </>
            )}
          </UploadCard>
        )}
      </Grid>

      <HiddenInput
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileSelect}
      />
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

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 12px;
`;

const ImageCard = styled.div`
  position: relative;
  aspect-ratio: 1;
  border-radius: 8px;
  overflow: hidden;
  background: #f3f4f6;
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const DeleteButton = styled.button`
  position: absolute;
  top: 4px;
  right: 4px;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  border: none;
  border-radius: 50%;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: rgba(0, 0, 0, 0.8);
  }

  svg {
    font-size: 16px;
  }
`;

const UploadCard = styled.button`
  aspect-ratio: 1;
  border: 2px dashed #d1d5db;
  border-radius: 8px;
  background: #f9fafb;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #6b7280;
  transition: all 0.2s;

  &:hover:not(:disabled) {
    border-color: #667eea;
    background: #f3f4f6;
    color: #667eea;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

const UploadText = styled.div`
  text-align: center;
  font-size: 12px;
`;

const SmallText = styled.span`
  font-size: 10px;
  color: #9ca3af;
`;

const UploadingText = styled.div`
  font-size: 12px;
  color: #667eea;
`;

const HiddenInput = styled.input`
  display: none;
`;
