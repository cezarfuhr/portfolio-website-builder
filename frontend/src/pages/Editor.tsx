import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { usePortfolioStore } from '@/stores/portfolioStore';
import { SectionEditor } from '@components/DragDrop/SectionEditor';
import { Section } from '@types/index';
import { FiSave, FiArrowLeft, FiEye } from 'react-icons/fi';
import { toast } from 'react-toastify';

export const Editor: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentPortfolio, fetchPortfolioById, updateSections, updatePortfolio } =
    usePortfolioStore();
  const [sections, setSections] = useState<Section[]>([]);

  useEffect(() => {
    if (id) {
      fetchPortfolioById(id);
    }
  }, [id, fetchPortfolioById]);

  useEffect(() => {
    if (currentPortfolio) {
      setSections(currentPortfolio.sections || []);
    }
  }, [currentPortfolio]);

  const handleSave = async () => {
    if (!id) return;

    try {
      await updateSections(id, sections);
      toast.success('Alterações salvas com sucesso!');
    } catch (error) {
      // Error handled by API service
    }
  };

  const handlePublish = async () => {
    if (!id || !currentPortfolio) return;

    try {
      await updatePortfolio(id, { published: !currentPortfolio.published });
      toast.success(
        currentPortfolio.published
          ? 'Portfólio despublicado!'
          : 'Portfólio publicado!'
      );
    } catch (error) {
      // Error handled by API service
    }
  };

  if (!currentPortfolio) {
    return <LoadingText>Carregando...</LoadingText>;
  }

  return (
    <Container>
      <Header>
        <BackButton onClick={() => navigate('/dashboard')}>
          <FiArrowLeft /> Voltar
        </BackButton>
        <Title>{currentPortfolio.title}</Title>
        <Actions>
          <PublishButton onClick={handlePublish}>
            <FiEye />
            {currentPortfolio.published ? 'Despublicar' : 'Publicar'}
          </PublishButton>
          <SaveButton onClick={handleSave}>
            <FiSave /> Salvar
          </SaveButton>
        </Actions>
      </Header>

      <EditorContainer>
        <Sidebar>
          <SectionEditor
            sections={sections}
            onUpdateSections={setSections}
          />
        </Sidebar>

        <Preview>
          <PreviewHeader>Preview</PreviewHeader>
          <PreviewContent>
            {sections.filter((s) => s.visible).length === 0 ? (
              <EmptyPreview>
                <EmptyIcon>👁️</EmptyIcon>
                <EmptyText>Nenhuma seção visível</EmptyText>
                <EmptySubtext>
                  Adicione seções e marque como visíveis para vê-las aqui
                </EmptySubtext>
              </EmptyPreview>
            ) : (
              sections
                .filter((s) => s.visible)
                .sort((a, b) => a.order - b.order)
                .map((section) => (
                  <PreviewSection key={section.id}>
                    <SectionType>{section.type}</SectionType>
                    <SectionContent>
                      <pre>{JSON.stringify(section.content, null, 2)}</pre>
                    </SectionContent>
                  </PreviewSection>
                ))
            )}
          </PreviewContent>
        </Preview>
      </EditorContainer>
    </Container>
  );
};

const Container = styled.div`
  min-height: 100vh;
  background: #f3f4f6;
  display: flex;
  flex-direction: column;
`;

const Header = styled.header`
  background: white;
  border-bottom: 1px solid #e5e7eb;
  padding: 16px 24px;
  display: flex;
  align-items: center;
  gap: 24px;
`;

const BackButton = styled.button`
  background: none;
  border: 1px solid #e5e7eb;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  color: #6b7280;
  font-size: 14px;
  transition: all 0.2s;

  &:hover {
    background: #f9fafb;
    color: #1f2937;
  }
`;

const Title = styled.h1`
  font-size: 20px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  flex: 1;
`;

const Actions = styled.div`
  display: flex;
  gap: 12px;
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
  display: flex;
  align-items: center;
  gap: 6px;
  transition: background 0.2s;

  &:hover {
    background: #5568d3;
  }
`;

const PublishButton = styled.button`
  background: #10b981;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: background 0.2s;

  &:hover {
    background: #059669;
  }
`;

const EditorContainer = styled.div`
  display: flex;
  flex: 1;
  overflow: hidden;
`;

const Sidebar = styled.aside`
  width: 400px;
  background: white;
  border-right: 1px solid #e5e7eb;
  overflow-y: auto;
  padding: 24px;
`;

const Preview = styled.main`
  flex: 1;
  overflow-y: auto;
  background: #f9fafb;
`;

const PreviewHeader = styled.div`
  background: white;
  padding: 16px 24px;
  border-bottom: 1px solid #e5e7eb;
  font-weight: 600;
  color: #1f2937;
`;

const PreviewContent = styled.div`
  padding: 24px;
`;

const PreviewSection = styled.div`
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 24px;
  margin-bottom: 16px;
`;

const SectionType = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: #667eea;
  text-transform: uppercase;
  margin-bottom: 12px;
`;

const SectionContent = styled.div`
  font-size: 14px;
  color: #1f2937;

  pre {
    background: #f9fafb;
    padding: 12px;
    border-radius: 6px;
    overflow-x: auto;
  }
`;

const EmptyPreview = styled.div`
  text-align: center;
  padding: 80px 20px;
`;

const EmptyIcon = styled.div`
  font-size: 64px;
  margin-bottom: 16px;
`;

const EmptyText = styled.div`
  font-size: 20px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
`;

const EmptySubtext = styled.div`
  font-size: 14px;
  color: #6b7280;
`;

const LoadingText = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  font-size: 16px;
  color: #6b7280;
`;
