import Image from 'next/image';
import Link from 'next/link';
import { coverUrl, readCatalog, routeFromStudy } from '../lib/catalog';

export default function HomePage() {
  const catalog = readCatalog();

  return (
    <main>
      <p className="subtitle">Escolha um tema para ver os estudos disponíveis.</p>
      <div className="theme-list">
        {catalog.itens.map(tema => (
          <section className="card" key={tema.Tema}>
            <div className="theme-header">
              <h2>{tema.Tema}</h2>
              <div className="small">{tema.Estudos.length} estudo(s)</div>
            </div>
            <div className="study-grid">
              {tema.Estudos.map(estudo => {
                const href = `/${routeFromStudy(estudo, tema)}`;
                const capa = coverUrl(estudo, routeFromStudy(estudo, tema));
                return (
                  <Link className="card card-clickable" href={href} key={href}>
                    <div className="card-media">
                      {capa ? <Image className="card-cover" src={capa} alt={estudo.Titulo} fill sizes="(max-width: 520px) 100vw, (max-width: 1100px) 33vw, 260px" /> : <div className="small" style={{ padding: 12 }}>Sem imagem</div>}
                    </div>
                    <div className="card-body">
                      <div className="pill">Estudo</div>
                      <div style={{ fontWeight: 800, fontSize: 18, marginTop: 10 }}>{estudo.Titulo}</div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
