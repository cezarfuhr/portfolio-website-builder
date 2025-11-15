import React from 'react';
import styled from 'styled-components';
import { Theme } from '@types/index';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiTwitter, FiInstagram, FiGlobe } from 'react-icons/fi';

interface ContactSectionProps {
  content: any;
  theme: Theme;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ content, theme }) => {
  const socialIcons: Record<string, any> = {
    github: FiGithub,
    linkedin: FiLinkedin,
    twitter: FiTwitter,
    instagram: FiInstagram,
    website: FiGlobe,
  };

  const socialLinks = content.social || {};
  const hasSocial = Object.keys(socialLinks).some(key => socialLinks[key]);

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

          <ContactGrid>
            {(content.email || content.phone) && (
              <ContactInfo>
                {content.email && (
                  <InfoItem>
                    <IconWrapper $theme={theme}>
                      <FiMail />
                    </IconWrapper>
                    <InfoContent>
                      <InfoLabel>Email</InfoLabel>
                      <InfoLink
                        href={`mailto:${content.email}`}
                        $theme={theme}
                      >
                        {content.email}
                      </InfoLink>
                    </InfoContent>
                  </InfoItem>
                )}

                {content.phone && (
                  <InfoItem>
                    <IconWrapper $theme={theme}>
                      <FiPhone />
                    </IconWrapper>
                    <InfoContent>
                      <InfoLabel>Telefone</InfoLabel>
                      <InfoLink
                        href={`tel:${content.phone}`}
                        $theme={theme}
                      >
                        {content.phone}
                      </InfoLink>
                    </InfoContent>
                  </InfoItem>
                )}
              </ContactInfo>
            )}

            {hasSocial && (
              <SocialSection>
                <SocialTitle $theme={theme}>Redes Sociais</SocialTitle>
                <SocialLinks>
                  {Object.entries(socialLinks).map(([platform, url]) => {
                    if (!url) return null;
                    const Icon = socialIcons[platform];
                    if (!Icon) return null;

                    return (
                      <SocialLink
                        key={platform}
                        href={url as string}
                        target="_blank"
                        rel="noopener noreferrer"
                        $theme={theme}
                        title={platform}
                      >
                        <Icon />
                      </SocialLink>
                    );
                  })}
                </SocialLinks>
              </SocialSection>
            )}
          </ContactGrid>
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
  max-width: 800px;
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

const ContactGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const InfoItem = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`;

const IconWrapper = styled.div<{ $theme: Theme }>`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: ${(props) => `${props.$theme.colors.primary}20`};
  color: ${(props) => props.$theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
`;

const InfoContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const InfoLabel = styled.span`
  font-size: 0.875rem;
  color: #6b7280;
  font-weight: 500;
`;

const InfoLink = styled.a<{ $theme: Theme }>`
  font-family: ${(props) => props.$theme.fonts.body};
  font-size: 1.1rem;
  color: ${(props) => props.$theme.colors.text};
  text-decoration: none;
  transition: color 0.2s;

  &:hover {
    color: ${(props) => props.$theme.colors.primary};
  }
`;

const SocialSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
`;

const SocialTitle = styled.h3<{ $theme: Theme }>`
  font-family: ${(props) => props.$theme.fonts.heading};
  font-size: 1.5rem;
  font-weight: 600;
  color: ${(props) => props.$theme.colors.text};
  margin: 0;
`;

const SocialLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  justify-content: center;
`;

const SocialLink = styled.a<{ $theme: Theme }>`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: ${(props) => props.$theme.colors.primary};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

  &:hover {
    background: ${(props) => props.$theme.colors.secondary};
    transform: translateY(-4px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  }
`;
