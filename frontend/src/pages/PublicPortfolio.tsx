import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import { Portfolio } from '@types/index';
import { PortfolioRenderer } from '@components/PortfolioRenderer';
import api from '@services/api';

export const PublicPortfolio: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPortfolio = async () => {
      if (!slug) return;

      try {
        const response = await api.getPublicPortfolio(slug);
        setPortfolio(response.data);
      } catch (err) {
        setError('Portfólio não encontrado');
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolio();
  }, [slug]);

  if (loading) {
    return (
      <LoadingContainer>
        <LoadingSpinner />
        <LoadingText>Carregando portfólio...</LoadingText>
      </LoadingContainer>
    );
  }

  if (error || !portfolio) {
    return (
      <ErrorContainer>
        <ErrorIcon>😞</ErrorIcon>
        <ErrorTitle>Portfólio não encontrado</ErrorTitle>
        <ErrorText>
          O portfólio que você está procurando não existe ou não está publicado.
        </ErrorText>
      </ErrorContainer>
    );
  }

  return (
    <>
      <Helmet portfolio={portfolio} />
      <PortfolioRenderer portfolio={portfolio} />
    </>
  );
};

// Simple SEO helper component
const Helmet: React.FC<{ portfolio: Portfolio }> = ({ portfolio }) => {
  useEffect(() => {
    document.title = portfolio.title || 'Portfolio';
  }, [portfolio]);

  return null;
};

const LoadingContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #f9fafb;
`;

const LoadingSpinner = styled.div`
  width: 48px;
  height: 48px;
  border: 4px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

const LoadingText = styled.div`
  margin-top: 16px;
  font-size: 16px;
  color: #6b7280;
`;

const ErrorContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #f9fafb;
  padding: 20px;
  text-align: center;
`;

const ErrorIcon = styled.div`
  font-size: 64px;
  margin-bottom: 24px;
`;

const ErrorTitle = styled.h1`
  font-size: 32px;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 12px 0;
`;

const ErrorText = styled.p`
  font-size: 16px;
  color: #6b7280;
  max-width: 400px;
  margin: 0;
`;
