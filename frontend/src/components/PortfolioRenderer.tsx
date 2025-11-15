import React from 'react';
import styled from 'styled-components';
import { Portfolio } from '@types/index';
import { HeroSection } from './PortfolioSections/HeroSection';
import { AboutSection } from './PortfolioSections/AboutSection';
import { ProjectsSection } from './PortfolioSections/ProjectsSection';
import { SkillsSection } from './PortfolioSections/SkillsSection';
import { ContactSection } from './PortfolioSections/ContactSection';

interface PortfolioRendererProps {
  portfolio: Portfolio;
  preview?: boolean;
}

export const PortfolioRenderer: React.FC<PortfolioRendererProps> = ({
  portfolio,
  preview = false,
}) => {
  const renderSection = (section: any) => {
    if (!section.visible) return null;

    switch (section.type) {
      case 'hero':
        return (
          <HeroSection
            key={section.id}
            content={section.content}
            theme={portfolio.theme}
          />
        );
      case 'about':
        return (
          <AboutSection
            key={section.id}
            content={section.content}
            theme={portfolio.theme}
          />
        );
      case 'projects':
        return (
          <ProjectsSection
            key={section.id}
            content={section.content}
            theme={portfolio.theme}
          />
        );
      case 'skills':
        return (
          <SkillsSection
            key={section.id}
            content={section.content}
            theme={portfolio.theme}
          />
        );
      case 'contact':
        return (
          <ContactSection
            key={section.id}
            content={section.content}
            theme={portfolio.theme}
          />
        );
      default:
        return null;
    }
  };

  const sortedSections = [...portfolio.sections].sort((a, b) => a.order - b.order);

  return (
    <Container $theme={portfolio.theme} $preview={preview}>
      {sortedSections.map((section) => renderSection(section))}
    </Container>
  );
};

const Container = styled.div<{ $theme: any; $preview: boolean }>`
  width: 100%;
  background: ${(props) => props.$theme.colors.background};
  color: ${(props) => props.$theme.colors.text};
  font-family: ${(props) => props.$theme.fonts.body};
  ${(props) => props.$preview && `
    pointer-events: none;
  `}
`;
