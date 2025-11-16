import React from 'react';
import styled from 'styled-components';
import { Theme } from '@types/index';
import { motion } from 'framer-motion';

interface SkillsSectionProps {
  content: any;
  theme: Theme;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ content, theme }) => {
  const skills = content.skills || [];

  return (
    <Container $theme={theme}>
      <ContentWrapper>
        {content.title && <Title $theme={theme}>{content.title}</Title>}

        <SkillsGrid>
          {skills.map((skill: any, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <SkillCard>
                <SkillInfo>
                  <SkillName $theme={theme}>{skill.name}</SkillName>
                  <SkillLevel $theme={theme}>{skill.level}%</SkillLevel>
                </SkillInfo>
                <ProgressBar>
                  <ProgressFill
                    $theme={theme}
                    $level={skill.level}
                    as={motion.div}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.05 + 0.3 }}
                  />
                </ProgressBar>
              </SkillCard>
            </motion.div>
          ))}
        </SkillsGrid>
      </ContentWrapper>
    </Container>
  );
};

const Container = styled.section<{ $theme: Theme }>`
  padding: 100px 20px;
  background: ${(props) => props.$theme.colors.background};
`;

const ContentWrapper = styled.div`
  max-width: 1000px;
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

const SkillsGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const SkillCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const SkillInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const SkillName = styled.span<{ $theme: Theme }>`
  font-family: ${(props) => props.$theme.fonts.body};
  font-size: 1.1rem;
  font-weight: 600;
  color: ${(props) => props.$theme.colors.text};
`;

const SkillLevel = styled.span<{ $theme: Theme }>`
  font-family: ${(props) => props.$theme.fonts.body};
  font-size: 1rem;
  font-weight: 500;
  color: ${(props) => props.$theme.colors.primary};
`;

const ProgressBar = styled.div`
  height: 12px;
  background: #e5e7eb;
  border-radius: 6px;
  overflow: hidden;
`;

const ProgressFill = styled.div<{ $theme: Theme; $level: number }>`
  height: 100%;
  background: linear-gradient(
    90deg,
    ${(props) => props.$theme.colors.primary},
    ${(props) => props.$theme.colors.secondary}
  );
  border-radius: 6px;
  transition: width 0.3s ease;
`;
