import { useState } from 'react';

export default function BrandRowsPanel({ rows, onReorder }) {
  const [dragIndex, setDragIndex] = useState(null);
  const [overIndex, setOverIndex] = useState(null);

  const handleDragStart = (index) => (e) => {
    setDragIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    // Без данных некоторых браузеров drag не стартует
    e.dataTransfer.setData('text/plain', String(index));
  };

  const handleDragOver = (index) => (e) => {
    e.preventDefault(); // без этого drop не сработает
    e.dataTransfer.dropEffect = 'move';
    if (index !== overIndex) setOverIndex(index);
  };

  const handleDrop = (index) => (e) => {
    e.preventDefault();
    if (dragIndex !== null && dragIndex !== index) {
      onReorder(dragIndex, index);
    }
    setDragIndex(null);
    setOverIndex(null);
  };

  const handleDragEnd = () => {
    setDragIndex(null);
    setOverIndex(null);
  };

  return (
    <div className="sub-panel">
      <div className="sub-panel-head">
        <b>Relevant brands</b>
        <span>
          {rows.filter((b) => b.status === 'Active').length} active ·{' '}
          {rows.filter((b) => b.status !== 'Active').length} inactive
        </span>
      </div>

      <table className="sub-table">
        <thead>
          <tr>
            <th className="drag-col" />
            <th>BRANDS</th><th>MARKET</th><th>STATUS</th><th>LABEL</th><th>ORDER</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((b, index) => (
            <tr
              key={b.brand}
              draggable
              onDragStart={handleDragStart(index)}
              onDragOver={handleDragOver(index)}
              onDrop={handleDrop(index)}
              onDragEnd={handleDragEnd}
              className={
                'drag-row' +
                (dragIndex === index ? ' dragging' : '') +
                (overIndex === index && dragIndex !== index ? ' drop-target' : '')
              }
            >
              <td className="drag-col">⠿</td>
              <td>{b.brand}</td>
              <td>{b.market}</td>
              <td><StatusChip status={b.status} /></td>
              <td><TagChip text={b.label} /></td>
              <td>{String(index + 1).padStart(2, '0')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StatusChip({ status }) {
  const cls = { Active: 'ok', Mixed: 'warn', Draft: 'muted', Inactive: 'muted' }[status] || 'muted';
  return <span className={'status-chip ' + cls}>{status}</span>;
}

function TagChip({ text }) {
  return <span className="tag-chip">{text}</span>;
}
