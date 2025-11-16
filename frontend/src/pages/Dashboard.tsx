import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useAuthStore } from '@/stores/authStore';
import { usePortfolioStore } from '@/stores/portfolioStore';
import { FiPlus, FiEdit, FiTrash2, FiEye, FiLogOut } from 'react-icons/fi';
import { toast } from 'react-toastify';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { portfolios, loading, fetchPortfolios, deletePortfolio } = usePortfolioStore();

  useEffect(() => {
    fetchPortfolios();
  }, [fetchPortfolios]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este portfólio?')) {
      try {
        await deletePortfolio(id);
        toast.success('Portfólio excluído com sucesso!');
      } catch (error) {
        // Error handled by API service
      }
    }
  };

  return (
    <Container>
      <Header>
        <HeaderContent>
          <Logo>Portfolio Builder</Logo>
          <UserSection>
            <UserName>{user?.name}</UserName>
            <LogoutButton onClick={handleLogout}>
              <FiLogOut /> Sair
            </LogoutButton>
          </UserSection>
        </HeaderContent>
      </Header>

      <Main>
        <TitleSection>
          <Title>Meus Portfólios</Title>
          <CreateButton onClick={() => navigate('/templates')}>
            <FiPlus /> Criar Novo
          </CreateButton>
        </TitleSection>

        {loading ? (
          <LoadingText>Carregando...</LoadingText>
        ) : portfolios.length === 0 ? (
          <EmptyState>
            <EmptyIcon>📁</EmptyIcon>
            <EmptyText>Nenhum portfólio criado ainda</EmptyText>
            <EmptySubtext>
              Clique em "Criar Novo" para começar
            </EmptySubtext>
          </EmptyState>
        ) : (
          <Grid>
            {portfolios.map((portfolio) => (
              <Card key={portfolio._id}>
                <CardHeader>
                  <CardTitle>{portfolio.title}</CardTitle>
                  <StatusBadge $published={portfolio.published}>
                    {portfolio.published ? 'Publicado' : 'Rascunho'}
                  </StatusBadge>
                </CardHeader>
                <CardSlug>/{portfolio.slug}</CardSlug>
                <CardFooter>
                  <IconButton
                    onClick={() => navigate(`/editor/${portfolio._id}`)}
                    title="Editar"
                  >
                    <FiEdit />
                  </IconButton>
                  {portfolio.published && (
                    <IconButton
                      onClick={() =>
                        window.open(`/portfolio/${portfolio.slug}`, '_blank')
                      }
                      title="Visualizar"
                    >
                      <FiEye />
                    </IconButton>
                  )}
                  <IconButton
                    onClick={() => handleDelete(portfolio._id)}
                    title="Excluir"
                    $danger
                  >
                    <FiTrash2 />
                  </IconButton>
                </CardFooter>
              </Card>
            ))}
          </Grid>
        )}
      </Main>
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
  padding: 16px 0;
`;

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: #667eea;
`;

const UserSection = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const UserName = styled.div`
  font-weight: 500;
  color: #1f2937;
`;

const LogoutButton = styled.button`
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

const Main = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px 24px;
`;

const TitleSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
`;

const Title = styled.h1`
  font-size: 32px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`;

const CreateButton = styled.button`
  background: #667eea;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: background 0.2s;

  &:hover {
    background: #5568d3;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
`;

const Card = styled.div`
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 24px;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 8px;
`;

const CardTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
`;

const StatusBadge = styled.span<{ $published: boolean }>`
  background: ${(props) => (props.$published ? '#D1FAE5' : '#FEF3C7')};
  color: ${(props) => (props.$published ? '#065F46' : '#92400E')};
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
`;

const CardSlug = styled.div`
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 16px;
`;

const CardFooter = styled.div`
  display: flex;
  gap: 8px;
  padding-top: 16px;
  border-top: 1px solid #e5e7eb;
`;

const IconButton = styled.button<{ $danger?: boolean }>`
  background: none;
  border: 1px solid #e5e7eb;
  padding: 8px;
  border-radius: 6px;
  cursor: pointer;
  color: ${(props) => (props.$danger ? '#ef4444' : '#6b7280')};
  font-size: 16px;
  display: flex;
  align-items: center;
  transition: all 0.2s;

  &:hover {
    background: ${(props) => (props.$danger ? '#FEE2E2' : '#f9fafb')};
    border-color: ${(props) => (props.$danger ? '#ef4444' : '#667eea')};
    color: ${(props) => (props.$danger ? '#dc2626' : '#667eea')};
  }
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
  text-align: center;
  padding: 60px;
  font-size: 16px;
  color: #6b7280;
`;
