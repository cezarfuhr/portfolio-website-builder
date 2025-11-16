import React, { useRef } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import styled from 'styled-components';
import { Section } from '@types/index';
import { FiMove, FiEye, FiEyeOff, FiEdit, FiTrash2 } from 'react-icons/fi';

interface DraggableSectionProps {
  section: Section;
  index: number;
  moveSection: (dragIndex: number, hoverIndex: number) => void;
  onEdit: (section: Section) => void;
  onDelete: (sectionId: string) => void;
  onToggleVisibility: (sectionId: string) => void;
}

const ItemType = 'SECTION';

export const DraggableSection: React.FC<DraggableSectionProps> = ({
  section,
  index,
  moveSection,
  onEdit,
  onDelete,
  onToggleVisibility,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const [{ handlerId }, drop] = useDrop({
    accept: ItemType,
    collect(monitor) {
      return {
        handlerId: monitor.getHandlerId(),
      };
    },
    hover(item: any, monitor) {
      if (!ref.current) {
        return;
      }
      const dragIndex = item.index;
      const hoverIndex = index;

      if (dragIndex === hoverIndex) {
        return;
      }

      const hoverBoundingRect = ref.current?.getBoundingClientRect();
      const hoverMiddleY =
        (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      const clientOffset = monitor.getClientOffset();
      const hoverClientY = clientOffset!.y - hoverBoundingRect.top;

      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
        return;
      }

      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
        return;
      }

      moveSection(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
  });

  const [{ isDragging }, drag, preview] = useDrag({
    type: ItemType,
    item: () => {
      return { id: section.id, index };
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  drag(drop(ref));

  return (
    <SectionCard
      ref={ref}
      $isDragging={isDragging}
      $isVisible={section.visible}
      data-handler-id={handlerId}
    >
      <SectionHeader>
        <DragHandle>
          <FiMove />
        </DragHandle>
        <SectionInfo>
          <SectionType>{section.type}</SectionType>
          <SectionOrder>Posição: {index + 1}</SectionOrder>
        </SectionInfo>
        <Actions>
          <ActionButton
            onClick={() => onToggleVisibility(section.id)}
            title={section.visible ? 'Ocultar' : 'Mostrar'}
          >
            {section.visible ? <FiEye /> : <FiEyeOff />}
          </ActionButton>
          <ActionButton onClick={() => onEdit(section)} title="Editar">
            <FiEdit />
          </ActionButton>
          <ActionButton
            onClick={() => onDelete(section.id)}
            title="Excluir"
            $danger
          >
            <FiTrash2 />
          </ActionButton>
        </Actions>
      </SectionHeader>
      <SectionPreview>
        {JSON.stringify(section.content).substring(0, 100)}...
      </SectionPreview>
    </SectionCard>
  );
};

const SectionCard = styled.div<{ $isDragging: boolean; $isVisible: boolean }>`
  background: white;
  border: 2px solid ${(props) => (props.$isDragging ? '#3B82F6' : '#E5E7EB')};
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
  opacity: ${(props) => {
    if (props.$isDragging) return 0.5;
    if (!props.$isVisible) return 0.6;
    return 1;
  }};
  transition: all 0.2s ease;
  cursor: move;

  &:hover {
    border-color: #3B82F6;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
`;

const DragHandle = styled.div`
  color: #6B7280;
  font-size: 20px;
  display: flex;
  align-items: center;
`;

const SectionInfo = styled.div`
  flex: 1;
`;

const SectionType = styled.div`
  font-weight: 600;
  color: #1F2937;
  text-transform: capitalize;
`;

const SectionOrder = styled.div`
  font-size: 12px;
  color: #6B7280;
`;

const Actions = styled.div`
  display: flex;
  gap: 8px;
`;

const ActionButton = styled.button<{ $danger?: boolean }>`
  background: none;
  border: none;
  padding: 6px;
  cursor: pointer;
  color: ${(props) => (props.$danger ? '#EF4444' : '#6B7280')};
  font-size: 18px;
  display: flex;
  align-items: center;
  transition: color 0.2s;

  &:hover {
    color: ${(props) => (props.$danger ? '#DC2626' : '#3B82F6')};
  }
`;

const SectionPreview = styled.div`
  font-size: 12px;
  color: #9CA3AF;
  padding: 8px;
  background: #F9FAFB;
  border-radius: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;
