import type { ComponentType } from 'react';
import type { PartId, ToolId } from '../../domain/types';
import { BagZipperSvg } from './BagZipperSvg';
import { GlueCapSvg } from './GlueCapSvg';
import { PencilCupSvg } from './PencilCupSvg';

export interface ToolArtworkProps { partId?: PartId }
export const toolArtwork = {
  'glue-cap': GlueCapSvg,
  'bag-zipper': BagZipperSvg,
  'pencil-cup': PencilCupSvg,
} satisfies Record<ToolId, ComponentType<ToolArtworkProps>>;
