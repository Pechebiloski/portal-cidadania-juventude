import {
  BookOpen,
  HeartPulse,
  HandHeart,
  Leaf,
  School,
  Sprout,
  TreePine,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import AppIcon from './AppIcon.jsx';

const icons = {
  book: BookOpen,
  heart: HeartPulse,
  hands: HandHeart,
  leaf: Leaf,
  school: School,
  sprout: Sprout,
  tree: TreePine,
  users: Users,
};

export default function MapExplorer({ title, description, items }) {
  const [selectedId, setSelectedId] = useState(items[0]?.id);
  const selected = items.find((item) => item.id === selectedId) ?? items[0];

  return (
    <div className="map-explorer">
      <div className="map-node-grid" role="group" aria-label={title}>
        {items.map((item) => {
          const Icon = icons[item.icon] ?? Leaf;
          return (
            <button
              className="map-node"
              key={item.id}
              type="button"
              aria-pressed={selectedId === item.id}
              onClick={() => setSelectedId(item.id)}
            >
              <span className="map-node-icon" aria-hidden="true">
                <AppIcon icon={Icon} size="large" />
              </span>
              <span>{item.title}</span>
            </button>
          );
        })}
      </div>
      {selected && (
        <article
          key={selected.id}
          className="map-detail"
          aria-live="polite"
          aria-atomic="true"
        >
          <div className="map-detail-heading">
            <h3>{selected.title}</h3>
            <span className="article-badge">{selected.article}</span>
          </div>
          <p>{selected.text}</p>
        </article>
      )}
      <p className="sr-only">{description}</p>
    </div>
  );
}
