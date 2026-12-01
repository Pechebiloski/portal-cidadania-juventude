import { useId, useRef, useState } from 'react';

export default function Tabs({ label, tabs, initialTab }) {
  const generatedId = useId().replace(/:/g, '');
  const initialId = tabs.some((tab) => tab.id === initialTab)
    ? initialTab
    : tabs[0]?.id;
  const [activeId, setActiveId] = useState(initialId);
  const tabRefs = useRef([]);
  const activeTab = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  function onKeyDown(event, index) {
    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = tabs.length - 1;
    if (nextIndex === index) return;
    event.preventDefault();
    const nextTab = tabs[nextIndex];
    setActiveId(nextTab.id);
    tabRefs.current[nextIndex]?.focus();
  }

  if (!activeTab) return null;

  return (
    <div className="tabs">
      <div
        className="tab-list"
        role="tablist"
        aria-label={label}
        aria-orientation="horizontal"
      >
        {tabs.map((tab, index) => {
          const tabId = `${generatedId}-${tab.id}-tab`;
          const panelId = `${generatedId}-${tab.id}-panel`;
          const selected = activeId === tab.id;
          return (
            <button
              key={tab.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              id={tabId}
              role="tab"
              aria-controls={panelId}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(tab.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              {tab.label}
              {tab.article && <small>{tab.article}</small>}
            </button>
          );
        })}
      </div>
      {tabs.map((tab) => {
        const selected = activeId === tab.id;
        return (
          <section
            key={tab.id}
            id={`${generatedId}-${tab.id}-panel`}
            role="tabpanel"
            aria-labelledby={`${generatedId}-${tab.id}-tab`}
            hidden={!selected}
            tabIndex={0}
            className="tab-panel"
          >
            {selected && (
              <div className="tab-panel-content" key={tab.id}>
                {tab.content}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
