import React, { useState } from 'react';
import styled from 'styled-components';
import { Theme } from '@types/index';
import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

interface ProjectsSectionProps {
  content: any;
  theme: Theme;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ content, theme }) => {
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const projects = content.projects || [];

  return (
    <Container $theme={theme}>
      <ContentWrapper>
        {content.title && <Title $theme={theme}>{content.title}</Title>}

        <Grid>
          {projects.map((project: any, index: number) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProjectCard
                $theme={theme}
                onClick={() => setSelectedProject(project)}
              >
                {project.images && project.images.length > 0 && (
                  <ProjectImage src={project.images[0]} alt={project.title} />
                )}

                <ProjectContent>
                  <ProjectTitle $theme={theme}>{project.title}</ProjectTitle>
                  <ProjectDescription $theme={theme}>
                    {project.description}
                  </ProjectDescription>

                  {project.tags && project.tags.length > 0 && (
                    <Tags>
                      {project.tags.map((tag: string, i: number) => (
                        <Tag key={i} $theme={theme}>
                          {tag}
                        </Tag>
                      ))}
                    </Tags>
                  )}

                  <Links>
                    {project.liveUrl && (
                      <Link
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        $theme={theme}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FiExternalLink /> Ver Projeto
                      </Link>
                    )}
                    {project.githubUrl && (
                      <Link
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        $theme={theme}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FiGithub /> GitHub
                      </Link>
                    )}
                  </Links>
                </ProjectContent>

                {project.featured && (
                  <FeaturedBadge $theme={theme}>Destaque</FeaturedBadge>
                )}
              </ProjectCard>
            </motion.div>
          ))}
        </Grid>
      </ContentWrapper>
    </Container>
  );
};

const Container = styled.section<{ $theme: Theme }>`
  padding: 100px 20px;
  background: ${(props) => props.$theme.colors.background};
`;

const ContentWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled.h2<{ $theme: Theme }>`
  font-family: ${(props) => props.$theme.fonts.heading};
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  color: ${(props) => props.$theme.colors.text};
  text-align: center;
  margin: 0 0 60px 0;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
`;

const ProjectCard = styled.div<{ $theme: Theme }>`
  position: relative;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  }
`;

const ProjectImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const ProjectContent = styled.div`
  padding: 24px;
`;

const ProjectTitle = styled.h3<{ $theme: Theme }>`
  font-family: ${(props) => props.$theme.fonts.heading};
  font-size: 1.5rem;
  font-weight: 600;
  color: ${(props) => props.$theme.colors.text};
  margin: 0 0 12px 0;
`;

const ProjectDescription = styled.p<{ $theme: Theme }>`
  font-family: ${(props) => props.$theme.fonts.body};
  font-size: 1rem;
  line-height: 1.6;
  color: ${(props) => props.$theme.colors.text};
  opacity: 0.8;
  margin: 0 0 16px 0;
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
`;

const Tag = styled.span<{ $theme: Theme }>`
  padding: 4px 12px;
  background: ${(props) => `${props.$theme.colors.primary}20`};
  color: ${(props) => props.$theme.colors.primary};
  border-radius: 16px;
  font-size: 0.875rem;
  font-weight: 500;
`;

const Links = styled.div`
  display: flex;
  gap: 12px;
`;

const Link = styled.a<{ $theme: Theme }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: ${(props) => props.$theme.colors.primary};
  color: white;
  text-decoration: none;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  transition: background 0.2s;

  &:hover {
    background: ${(props) => props.$theme.colors.secondary};
  }

  svg {
    font-size: 16px;
  }
`;

const FeaturedBadge = styled.div<{ $theme: Theme }>`
  position: absolute;
  top: 16px;
  right: 16px;
  padding: 6px 12px;
  background: ${(props) => props.$theme.colors.accent};
  color: white;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
`;
