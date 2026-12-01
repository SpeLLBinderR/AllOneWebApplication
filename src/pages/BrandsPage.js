import RPanel from '../components/RPanel';
import './ContentHub.css';


export default function BrandsPage({ brands }) {
  return (
    <div className="workspace">
      <section className="card content-card">
        <div className="content-head">
          <h2>Brands</h2>
        </div>
        <p className="brands-sub">
          All brands available in your workspace. Add a brand from the Content hub
          by selecting games and clicking "＋ Add new brand".
        </p>

        <div className="table">
          <div className="table-head">
            <span className="grow">BRAND</span>
            <span>MARKET</span>
            <span />
          </div>
          {brands.map((b) => (
            <div key={b.name} className="table-row">
              <span className="cell-game grow">
                <span className="game-icon">🏦</span>
                <b>{b.name}</b>
              </span>
              <span className="cell-mid">{b.market || '—'}</span>
              <span className="cell-mid">⋯</span>
            </div>
          ))}
        </div>
      </section>

      <RPanel tip="Brands represent individual casinos. Add one from the Content hub to start assigning content to it." />
    </div>
  );
}

