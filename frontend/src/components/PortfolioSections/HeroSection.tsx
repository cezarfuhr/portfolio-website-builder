import React from 'react';
import styled from 'styled-components';
import { Theme } from '@types/index';
import { motion } from 'framer-motion';

interface HeroSectionProps {
  content: any;
  theme: Theme;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ content, theme }) => {
  return (
    <Container $theme={theme} $hasBackground={!!content.backgroundImage}>
      {content.backgroundImage && <BackgroundImage src={content.backgroundImage} />}
      <Overlay />
      <Content>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {content.title && <Title $theme={theme}>{content.title}</Title>}
          {content.subtitle && (
            <Subtitle $theme={theme}>{content.subtitle}</Subtitle>
          )}
          {content.description && (
            <Description $theme={theme}>{content.description}</Description>
          )}
          {content.cta && content.cta.text && (
            <CTAButton
              href={content.cta.link || '#'}
              $theme={theme}
            >
              {content.cta.text}
            </CTAButton>
          )}
        </motion.div>
      </Content>
    </Container>
  );
};

const Container = styled.section<{ $theme: Theme; $hasBackground: boolean }>`
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  background: ${(props) =>
    props.$hasBackground ? 'transparent' : props.$theme.colors.background};
  overflow: hidden;
`;

const BackgroundImage = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
`;

const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
  z-index: 1;
`;

const Content = styled.div`
  position: relative;
  z-index: 2;
  max-width: 900px;
  text-align: center;
`;

const Title = styled.h1<{ $theme: Theme }>`
  font-family: ${(props) => props.$theme.fonts.heading};
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 700;
  color: ${(props) => props.$theme.colors.text};
  margin: 0 0 20px 0;
  line-height: 1.2;
`;

const Subtitle = styled.h2<{ $theme: Theme }>`
  font-family: ${(props) => props.$theme.fonts.body};
  font-size: clamp(1.25rem, 3vw, 2rem);
  font-weight: 500;
  color: ${(props) => props.$theme.colors.primary};
  margin: 0 0 20px 0;
`;

const Description = styled.p<{ $theme: Theme }>`
  font-family: ${(props) => props.$theme.fonts.body};
  font-size: clamp(1rem, 2vw, 1.25rem);
  color: ${(props) => props.$theme.colors.text};
  margin: 0 0 40px 0;
  opacity: 0.9;
`;

const CTAButton = styled.a<{ $theme: Theme }>`
  display: inline-block;
  padding: 16px 40px;
  background: ${(props) => props.$theme.colors.primary};
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-family: ${(props) => props.$theme.fonts.body};
  font-size: 1.1rem;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 4px 14px 0 rgba(0, 0, 0, 0.15);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
    background: ${(props) => props.$theme.colors.secondary};
  }
`;
