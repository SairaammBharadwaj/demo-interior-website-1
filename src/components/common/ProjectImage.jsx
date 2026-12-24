import { imageUrl, imageWidths } from '../../data/studio';

export default function ProjectImage({ view, sizes, priority = false, ...props }) {
  return (
    <img
      src={imageUrl(view.id, 768)}
      srcSet={imageWidths.map(width => `${imageUrl(view.id, width)} ${width}w`).join(', ')}
      sizes={sizes}
      width="1536"
      height="1024"
      alt={view.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      {...props}
    />
  );
}
