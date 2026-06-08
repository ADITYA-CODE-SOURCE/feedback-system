function EmptyState({ title, description, action }) {
  return (
    <div className="empty-state-card">
      <h3>{title}</h3>
      <p>{description}</p>
      {action ? <div className="empty-state-card__action">{action}</div> : null}
    </div>
  );
}

export default EmptyState;
