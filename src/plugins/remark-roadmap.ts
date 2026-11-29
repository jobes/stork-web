import type { Root, RootContent } from 'mdast';
import { roadmap, roadmapUpdatedAt, type RoadmapStatus } from '../data/roadmap';
import { modules, moduleStatusLabels } from '../data/hardware';

export function remarkHardwareStatus() {
  return (tree: Root) => {
    const marker = tree.children.findIndex(
      (node) =>
        node.type === 'paragraph' &&
        node.children.length === 1 &&
        node.children[0].type === 'text' &&
        node.children[0].value === 'STORK_HARDWARE_STATUS',
    );
    if (marker === -1) return;
    tree.children.splice(marker, 1);
    tree.children = tree.children.flatMap((node): RootContent[] => {
      if (node.type !== 'heading' || node.depth !== 3) return [node];
      const title = node.children
        .map((child) => ('value' in child ? child.value : ''))
        .join('');
      const module = modules.find((item) => item.name === title);
      if (!module) return [node];
      return [
        node,
        {
          type: 'paragraph',
          children: [
            {
              type: 'strong',
              children: [
                {
                  type: 'text',
                  value: `Status: ${moduleStatusLabels[module.status]}.`,
                },
              ],
            },
          ],
        },
      ];
    });
  };
}

// Expand in Markdown so Starlight indexes the generated headings and links.
export default function remarkRoadmap() {
  return (tree: Root) => {
    const marker = tree.children.findIndex(
      (node) =>
        node.type === 'paragraph' &&
        node.children.length === 1 &&
        node.children[0].type === 'text' &&
        node.children[0].value === 'STORK_ROADMAP',
    );
    if (marker === -1) return;
    const sections: [RoadmapStatus, string][] = [
      ['implemented', 'Implemented in the app source'],
      ['released', 'Released hardware'],
      ['in-development', 'In development'],
      ['planned', 'Planned'],
      ['testing', 'Testing'],
      ['proposed', 'Proposed'],
    ];
    const nodes: RootContent[] = [
      {
        type: 'paragraph',
        children: [
          {
            type: 'text',
            value: `Editorial update: ${roadmapUpdatedAt}. Hardware statuses follow the hardware catalog. These summaries are not an automated issue sync.`,
          },
        ],
      },
    ];
    for (const [status, title] of sections) {
      const items = roadmap.filter((item) => item.status === status);
      if (!items.length) continue;
      nodes.push(
        {
          type: 'heading',
          depth: 2,
          children: [{ type: 'text', value: title }],
        },
        {
          type: 'list',
          ordered: false,
          spread: false,
          children: items.map((item) => ({
            type: 'listItem',
            spread: false,
            children: [
              {
                type: 'paragraph',
                children: [
                  {
                    type: 'link',
                    url: item.source,
                    children: [{ type: 'text', value: item.title }],
                  },
                  { type: 'text', value: ` — ${item.description}` },
                ],
              },
            ],
          })),
        },
      );
    }
    tree.children.splice(marker, 1, ...nodes);
  };
}
