import React from 'react';
import styled from 'styled-components';
import { Theme } from '@types/index';
import { motion } from 'framer-motion';

interface AboutSectionProps {
  content: any;
  theme: Theme;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ content, theme }) => {
  return (
    <Container $theme={theme}>
      <ContentWrapper>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {content.title && <Title $theme={theme}>{content.title}</Title>}

          <Grid>
            {content.image && (
              <ImageContainer>
                <ProfileImage src={content.image} alt={content.title || 'Profile'} />
              </ImageContainer>
            )}

            <TextContent>
              {content.description && (
                <Description $theme={theme}>{content.description}</Description>
              )}

              {(content.email || content.location) && (
                <Info>
                  {content.email && (
                    <InfoItem $theme={theme}>
                      <InfoLabel>Email:</InfoLabel>
                      <InfoLink href={`mailto:${content.email}`} $theme={theme}>
                        {content.email}
                      </InfoLink>
                    </InfoItem>
                  )}
                  {content.location && (
                    <InfoItem $theme={theme}>
                      <InfoLabel>Localização:</InfoLabel>
                      <span>{content.location}</span>
                    </InfoItem>
                  )}
                </Info>
              )}
            </TextContent>
          </Grid>
        </motion.div>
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
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 60px;
  align-items: center;
`;

const ImageContainer = styled.div`
  display: flex;
  justify-content: center;
`;

const ProfileImage = styled.img`
  width: 100%;
  max-width: 400px;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
`;

const TextContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

const Description = styled.p<{ $theme: Theme }>`
  font-family: ${(props) => props.$theme.fonts.body};
  font-size: 1.1rem;
  line-height: 1.8;
  color: ${(props) => props.$theme.colors.text};
  margin: 0;
  white-space: pre-wrap;
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const InfoItem = styled.div<{ $theme: Theme }>`
  font-family: ${(props) => props.$theme.fonts.body};
  font-size: 1rem;
  color: ${(props) => props.$theme.colors.text};
  display: flex;
  gap: 8px;
`;

const InfoLabel = styled.span`
  font-weight: 600;
`;

const InfoLink = styled.a<{ $theme: Theme }>`
  color: ${(props) => props.$theme.colors.primary};
  text-decoration: none;
  transition: color 0.2s;

  &:hover {
    color: ${(props) => props.$theme.colors.secondary};
    text-decoration: underline;
  }
`;
