export default function TabSwitcher({ activeTab, onChange }) {
  const tabs = [
    { id: 'public', label: 'Explorar Obras' },
    { id: 'admin', label: 'Área Administrativa' }
  ];
  return (
    <div className="tab-strip">
      {tabs.map((tab) => (
        <button key={tab.id} type="button" className={tab.id === activeTab ? 'tab-button tab-button-active' : 'tab-button'} onClick={() => onChange(tab.id)}>
          {tab.label}
        </button>
      ))}
    </div>
  );
}
