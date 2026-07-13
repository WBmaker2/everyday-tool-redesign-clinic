import { toolArtwork } from '../assets/tools/registry';
import type { PartId, ToolId } from '../domain/types';

interface Props { toolId: ToolId; partId?: PartId; compare?: boolean }

export function ToolPreview({ toolId, partId, compare = false }: Props) {
  const Artwork = toolArtwork[toolId];
  if (!compare) return <div className="tool-art"><Artwork partId={partId} /></div>;
  return (
    <div className="preview-grid" aria-label="바꾸기 전과 후 비교">
      <figure><figcaption>바꾸기 전</figcaption><div className="tool-art"><Artwork /></div></figure>
      <figure><figcaption>바꾼 후</figcaption><div className="tool-art changed"><Artwork partId={partId} /></div></figure>
    </div>
  );
}
