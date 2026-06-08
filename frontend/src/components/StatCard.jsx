function StatCard({ title, value, tone = 'default', helper }) {
  return (
    <article className={`stat-card stat-card--${tone}`}>
      <span className="stat-card__label">{title}</span>
      <strong>{value}</strong>
      {helper ? <p className="stat-card__helper">{helper}</p> : null}
    </article>
  );
}

export default StatCard;
