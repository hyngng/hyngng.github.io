import { withBase } from '../utils/base';
import { rewriteToCdnUrl, shouldRewriteCdnUrl } from '../utils/cdn';

type MarkdownNode = {
  type?: string;
  url?: string;
  children?: MarkdownNode[];
};

type RemarkCdnImagesOptions = {
  basePrefix?: string;
};

function visitImages(node: MarkdownNode, basePrefix: string) {
  if (node.type === 'image' && node.url && shouldRewriteCdnUrl(node.url)) {
    node.url = withBase(rewriteToCdnUrl(node.url), basePrefix);
  }

  node.children?.forEach((child) => visitImages(child, basePrefix));
}

export function remarkCdnImages(options: RemarkCdnImagesOptions = {}) {
  const basePrefix = options.basePrefix ?? '';
  return (tree: MarkdownNode) => {
    visitImages(tree, basePrefix);
  };
}
