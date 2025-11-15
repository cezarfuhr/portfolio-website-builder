import React, { useState } from 'react';
import styled from 'styled-components';
import { HexColorPicker } from 'react-colorful';
import { Theme } from '@types/index';
import { FiPalette, FiType } from 'react-icons/fi';
import { themes } from '@templates/defaultTemplates';

interface ThemeCustomizerProps {
  theme: Theme;
  onChange: (theme: Theme) => void;
}

export const ThemeCustomizer: React.FC<ThemeCustomizerProps> = ({
  theme,
  onChange,
}) => {
  const [activeColorPicker, setActiveColorPicker] = useState<string | null>(null);

  const handleColorChange = (colorKey: string, value: string) => {
    onChange({
      ...theme,
      colors: {
        ...theme.colors,
        [colorKey]: value,
      },
    });
  };

  const handleFontChange = (fontKey: 'heading' | 'body', value: string) => {
    onChange({
      ...theme,
      fonts: {
        ...theme.fonts,
        [fontKey]: value,
      },
    });
  };

  const handlePresetTheme = (preset: Theme) => {
    onChange(preset);
  };

  const colorOptions = [
    { key: 'primary', label: 'Primary' },
    { key: 'secondary', label: 'Secondary' },
    { key: 'background', label: 'Background' },
    { key: 'text', label: 'Text' },
    { key: 'accent', label: 'Accent' },
  ];

  const fontOptions = [
    'Inter, sans-serif',
    'Poppins, sans-serif',
    'Helvetica, Arial, sans-serif',
    'Georgia, serif',
    'Playfair Display, serif',
    'Merriweather, serif',
    'Space Grotesk, sans-serif',
    'Open Sans, sans-serif',
  ];

  return (
    <Container>
      <Section>
        <SectionTitle>
          <FiPalette /> Presets de Temas
        </SectionTitle>
        <PresetGrid>
          {themes.map((preset) => (
            <PresetCard
              key={preset.name}
              onClick={() => handlePresetTheme(preset)}
              $active={preset.name === theme.name}
            >
              <PresetName>{preset.name}</PresetName>
              <ColorPreview>
                {Object.values(preset.colors).slice(0, 3).map((color, i) => (
                  <ColorDot key={i} $color={color} />
                ))}
              </ColorPreview>
            </PresetCard>
          ))}
        </PresetGrid>
      </Section>

      <Section>
        <SectionTitle>
          <FiPalette /> Cores
        </SectionTitle>
        <ColorGrid>
          {colorOptions.map(({ key, label }) => (
            <ColorOption key={key}>
              <ColorLabel>{label}</ColorLabel>
              <ColorButton
                $color={theme.colors[key as keyof typeof theme.colors]}
                onClick={() =>
                  setActiveColorPicker(
                    activeColorPicker === key ? null : key
                  )
                }
              >
                {theme.colors[key as keyof typeof theme.colors]}
              </ColorButton>
              {activeColorPicker === key && (
                <PickerPopover>
                  <PickerOverlay
                    onClick={() => setActiveColorPicker(null)}
                  />
                  <Picker>
                    <HexColorPicker
                      color={theme.colors[key as keyof typeof theme.colors]}
                      onChange={(color) => handleColorChange(key, color)}
                    />
                  </Picker>
                </PickerPopover>
              )}
            </ColorOption>
          ))}
        </ColorGrid>
      </Section>

      <Section>
        <SectionTitle>
          <FiType /> Fontes
        </SectionTitle>
        <FontGroup>
          <FormGroup>
            <Label>Fonte dos Títulos</Label>
            <Select
              value={theme.fonts.heading}
              onChange={(e) => handleFontChange('heading', e.target.value)}
            >
              {fontOptions.map((font) => (
                <option key={font} value={font}>
                  {font.split(',')[0]}
                </option>
              ))}
            </Select>
          </FormGroup>

          <FormGroup>
            <Label>Fonte do Corpo</Label>
            <Select
              value={theme.fonts.body}
              onChange={(e) => handleFontChange('body', e.target.value)}
            >
              {fontOptions.map((font) => (
                <option key={font} value={font}>
                  {font.split(',')[0]}
                </option>
              ))}
            </Select>
          </FormGroup>
        </FontGroup>
      </Section>
    </Container>
  );
};

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 24px;
  background: white;
  border-radius: 12px;
`;

const Section = styled.div``;

const SectionTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
  display: flex;
  align-items: center;
  gap: 8px;

  svg {
    font-size: 18px;
  }
`;

const PresetGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 12px;
`;

const PresetCard = styled.div<{ $active: boolean }>`
  padding: 12px;
  border: 2px solid ${(props) => (props.$active ? '#667eea' : '#e5e7eb')};
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: #667eea;
    transform: translateY(-2px);
  }
`;

const PresetName = styled.div`
  font-size: 13px;
  font-weight: 500;
  color: #1f2937;
  margin-bottom: 8px;
`;

const ColorPreview = styled.div`
  display: flex;
  gap: 4px;
`;

const ColorDot = styled.div<{ $color: string }>`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: ${(props) => props.$color};
  border: 1px solid rgba(0, 0, 0, 0.1);
`;

const ColorGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ColorOption = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
`;

const ColorLabel = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  min-width: 100px;
`;

const ColorButton = styled.button<{ $color: string }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 16px;
  background: ${(props) => props.$color};
  color: ${(props) => {
    // Simple contrast check
    const hex = props.$color.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 155 ? '#000' : '#fff';
  }};
  border: 2px solid #e5e7eb;
  border-radius: 6px;
  font-size: 13px;
  font-family: monospace;
  cursor: pointer;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.05);
  }
`;

const PickerPopover = styled.div`
  position: absolute;
  top: 100%;
  left: 100px;
  z-index: 100;
  margin-top: 8px;
`;

const PickerOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
`;

const Picker = styled.div`
  position: relative;
  background: white;
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  padding: 16px;

  .react-colorful {
    width: 200px;
    height: 200px;
  }
`;

const FontGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #374151;
`;

const Select = styled.select`
  padding: 10px 14px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  background: white;
  cursor: pointer;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;
