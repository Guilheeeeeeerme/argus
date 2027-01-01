import { useMemo, useState } from 'react';
import {
  Badge,
  Button,
  Card,
  PageHeader,
  Tabs,
  badgeVariantForTriageState,
} from '@argus/design-system';
import { loadFixture, type TriageState } from './fixture';

const STATE_LABEL: Record<TriageState, string> = {
  open: 'Aberto',
  confirmed: 'Confirmado',
  dismissed: 'Descartado',
  false_positive: 'Falso positivo',
};

export function App() {
  const data = loadFixture();
  const [view, setView] = useState('conta');
  const camerasByUnit = useMemo(() => {
    return data.units.map(unit => ({
      unit,
      cameras: data.cameras.filter(camera => camera.unitId === unit.id),
    }));
  }, [data]);

  return (
    <main className="guest-shell">
      <PageHeader title="Argus" description={data.account.name} />
      <p role="status">{data.notice}</p>
      <Tabs
        aria-label="Vistas da demo"
        tabs={[
          { id: 'conta', label: 'Visão da conta' },
          { id: 'triagem', label: 'Triagem ilustrada' },
        ]}
        value={view}
        onChange={setView}
      />
      {view === 'conta' ? (
        camerasByUnit.map(({ unit, cameras }) => (
          <section key={unit.id}>
            <h2>{unit.name}</h2>
            <div className="guest-grid">
              {cameras.map(camera => (
                <Card key={camera.id}>
                  <div className="guest-placeholder" aria-label={`Quadro estático de ${camera.name}`}>
                    {camera.name}
                    <br />
                    {unit.name}
                  </div>
                </Card>
              ))}
            </div>
          </section>
        ))
      ) : (
        <div className="guest-grid">
          {data.cases.map(item => {
            const camera = data.cameras.find(entry => entry.id === item.cameraId);
            const unit = data.units.find(entry => entry.id === camera?.unitId);
            return (
              <Card key={item.id}>
                <Badge variant={badgeVariantForTriageState(item.state)}>{STATE_LABEL[item.state]}</Badge>
                <p>{item.summary}</p>
                <div className="guest-placeholder">
                  {camera?.name}
                  <br />
                  {unit?.name}
                </div>
                <div className="guest-actions">
                  <Button disabled>Confirmar</Button>
                  <Button disabled variant="secondary">
                    Descartar
                  </Button>
                  <Button disabled variant="ghost">
                    Falso positivo
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </main>
  );
}
