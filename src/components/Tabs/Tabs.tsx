import { useId, useMemo, useState, type KeyboardEvent } from 'react';
import styles from './Tabs.module.css';

export type TabItem = {
  id: string;
  label: string;
  content: React.ReactNode;
};

type TabsProps = {
  tabs: TabItem[];
  defaultTabId?: string;
  ariaLabel?: string;
};

export function Tabs({
  tabs,
  defaultTabId,
  ariaLabel = 'Tabs',
}: TabsProps) {
  const baseId = useId().replace(/:/g, '');
  const firstTabId = tabs[0]?.id;
  const resolvedDefaultTabId = useMemo(() => {
    if (!defaultTabId) {
      return firstTabId;
    }

    return tabs.some((tab) => tab.id === defaultTabId)
      ? defaultTabId
      : firstTabId;
  }, [defaultTabId, firstTabId, tabs]);

  const [activeTabId, setActiveTabId] = useState(
    resolvedDefaultTabId
  );

  const activeTab = tabs.find((tab) => tab.id === activeTabId);

  const focusTabById = (tabId: string) => {
    const tabButton = document.getElementById(`${baseId}-${tabId}-tab`);

    if (tabButton instanceof HTMLButtonElement) {
      tabButton.focus();
    }
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, tabId: string) => {
    const currentIndex = tabs.findIndex((tab) => tab.id === tabId);

    if (currentIndex < 0) {
      return;
    }

    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();

      const direction = event.key === 'ArrowRight' ? 1 : -1;
      const nextIndex = (currentIndex + direction + tabs.length) % tabs.length;
      const nextTab = tabs[nextIndex];

      setActiveTabId(nextTab.id);
      focusTabById(nextTab.id);
    }

    if (event.key === 'Home') {
      event.preventDefault();

      const firstTab = tabs[0];

      if (firstTab) {
        setActiveTabId(firstTab.id);
        focusTabById(firstTab.id);
      }
    }

    if (event.key === 'End') {
      event.preventDefault();

      const lastTab = tabs[tabs.length - 1];

      if (lastTab) {
        setActiveTabId(lastTab.id);
        focusTabById(lastTab.id);
      }
    }
  };

  return (
    <div className={styles.tabs}>
      <div
        className={styles.tabList}
        role="tablist"
        aria-label={ariaLabel}
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTabId;

          return (
            <button
              key={tab.id}
              id={`${baseId}-${tab.id}-tab`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`${baseId}-${tab.id}-panel`}
              tabIndex={isActive ? 0 : -1}
              className={`${styles.tab} ${isActive ? styles.active : ''}`}
              onClick={() => setActiveTabId(tab.id)}
              onKeyDown={(event) => handleTabKeyDown(event, tab.id)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab && (
        <div
          id={`${baseId}-${activeTab.id}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-${activeTab.id}-tab`}
          tabIndex={0}
          className={styles.panel}
        >
          {activeTab.content}
        </div>
      )}
    </div>
  );
}