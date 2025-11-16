import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { Template } from '@types/index';
import api from '@services/api';
import { toast } from 'react-toastify';
import { FiCheck, FiArrowLeft } from 'react-icons/fi';
import { usePortfolioStore } from '@/stores/portfolioStore';

export const Templates: React.FC = () => {
  const navigate = useNavigate();
  const { createPortfolio } = usePortfolioStore();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const response = await api.getTemplates();
        setTemplates(response.data);
      } catch (error) {
        toast.error('Erro ao carregar templates');
      } finally {
        setLoading(false);
      }
    };

    fetchTemplates();
  }, []);

  const handleCreatePortfolio = async () => {
    if (!selectedTemplate) return;

    setCreating(true);
    try {
      const slug = `portfolio-${Date.now()}`;
      const portfolio = await createPortfolio({
        title: 'Meu Portfólio',
        slug,
        template: selectedTemplate.name,
        theme: selectedTemplate.defaultTheme,
        sections: selectedTemplate.sections,
      });

      toast.success('Portfólio criado com sucesso!');
      navigate(`/editor/${portfolio._id}`);
    } catch (error) {
      // Error handled by API service
    } finally {
      setCreating(false);
    }
  };

  if (loading) {
    return (
      <LoadingContainer>
        <LoadingText>Carregando templates...</LoadingText>
      </LoadingContainer>
    );
  }

  return (
    <Container>
      <Header>
        <BackButton onClick={() => navigate('/dashboard')}>
          <FiArrowLeft /> Voltar
        </BackButton>
        <Title>Escolha um Template</Title>
        {selectedTemplate && (
          <CreateButton onClick={handleCreatePortfolio} disabled={creating}>
            {creating ? 'Criando...' : 'Criar Portfólio'}
          </CreateButton>
        )}
      </Header>

      <Content>
        <Grid>
          {templates.map((template) => (
            <TemplateCard
              key={template._id}
              $selected={selectedTemplate?._id === template._id}
              onClick={() => setSelectedTemplate(template)}
            >
              {selectedTemplate?._id === template._id && (
                <SelectedBadge>
                  <FiCheck /> Selecionado
                </SelectedBadge>
              )}

              <TemplateThumbnail>
                {template.thumbnail ? (
                  <img src={template.thumbnail} alt={template.name} />
                ) : (
                  <PlaceholderThumb>{template.name[0]}</PlaceholderThumb>
                )}
              </TemplateThumbnail>

              <TemplateInfo>
                <TemplateName>{template.name}</TemplateName>
                <TemplateDescription>{template.description}</TemplateDescription>

                <TemplateFooter>
                  <TemplateCategory>{template.category}</TemplateCategory>
                  {template.isPremium && <PremiumBadge>Premium</PremiumBadge>}
                </TemplateFooter>
              </TemplateInfo>
            </TemplateCard>
          ))}
        </Grid>

        {templates.length === 0 && (
          <EmptyState>
            <EmptyIcon>📋</EmptyIcon>
            <EmptyText>Nenhum template disponível</EmptyText>
          </EmptyState>
        )}
      </Content>
    </Container>
  );
};

const Container = styled.div`
  min-height: 100vh;
  background: #f9fafb;
`;

const Header = styled.header`
  background: white;
  border-bottom: 1px solid #e5e7eb;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  gap: 24px;
  position: sticky;
  top: 0;
  z-index: 10;
`;

const BackButton = styled.button`
  background: none;
  border: 1px solid #e5e7eb;
  padding: 10px 16px;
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
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
  flex: 1;
`;

const CreateButton = styled.button`
  background: #667eea;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover:not(:disabled) {
    background: #5568d3;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const Content = styled.main`
  max-width: 1400px;
  margin: 0 auto;
  padding: 48px 24px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
`;

const TemplateCard = styled.div<{ $selected: boolean }>`
  position: relative;
  background: white;
  border: 2px solid ${(props) => (props.$selected ? '#667eea' : '#e5e7eb')};
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    border-color: #667eea;
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
  }
`;

const SelectedBadge = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  background: #667eea;
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 4px;
  z-index: 2;
`;

const TemplateThumbnail = styled.div`
  width: 100%;
  height: 200px;
  background: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const PlaceholderThumb = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  font-weight: 700;
`;

const TemplateInfo = styled.div`
  padding: 20px;
`;

const TemplateName = styled.h3`
  font-size: 20px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 8px 0;
`;

const TemplateDescription = styled.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0 0 16px 0;
  line-height: 1.5;
`;

const TemplateFooter = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const TemplateCategory = styled.span`
  padding: 4px 12px;
  background: #f3f4f6;
  color: #6b7280;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  text-transform: capitalize;
`;

const PremiumBadge = styled.span`
  padding: 4px 12px;
  background: #fef3c7;
  color: #92400e;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
`;

const LoadingContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const LoadingText = styled.div`
  font-size: 16px;
  color: #6b7280;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 80px 20px;
`;

const EmptyIcon = styled.div`
  font-size: 64px;
  margin-bottom: 16px;
`;

const EmptyText = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
`;
