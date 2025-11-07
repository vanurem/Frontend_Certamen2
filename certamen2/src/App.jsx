import { useRef, useState, useEffect } from 'react';
import AppToolbar from './components/Toolbar';
import TicketsRegister from './components/TicketsRegister';
import { Toast } from 'primereact/toast';
import TicketsTable from './components/TicketsTable';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { movieOptions } from './components/TicketOptions';

function App() {
  const toast = useRef(null);
  const [tickets, setTickets] = useState([]);
  const [movieFilter, setMovieFilter] = useState(null);
  const registerPanelRef = useRef(null);
  const [panelHeight, setPanelHeight] = useState(null);

  const handleAddTicket = (ticket) => {
    setTickets([...tickets, ticket]);
  };

  useEffect(() => {
    if (registerPanelRef.current) {
      setPanelHeight(registerPanelRef.current.offsetHeight);
    }
  }, [tickets]);

  const filteredTickets =
    movieFilter === null
      ? tickets
      : tickets.filter(ticket =>
          Array.isArray(ticket.movies)
            ? ticket.movies.includes(movieFilter)
            : ticket.movies === movieFilter
        );

  return (
    <div className='d-flex justify-content-center my-4'>
      <Toast ref={toast} />
      <div className="d-flex flex-column gap-4" style={{ minWidth: 1000, maxWidth: 1000, width: '100%' }}>
        <AppToolbar />
        <div className="row">
          <div className="col-6">
            <div ref={registerPanelRef}>
              <TicketsRegister onAddTicket={handleAddTicket} toast={toast} />
            </div>
          </div>
          <div className="col-6">
            <div className="d-flex align-items-center mb-3" style={{ gap: 8 }}>
              <Dropdown
                value={movieFilter}
                options={movieOptions}
                onChange={e => setMovieFilter(e.value)}
                placeholder="Filtrar por película"
                optionLabel="label"
                style={{ flex: 1 }}
              />
              <Button
                icon="pi pi-times"
                className="p-button-secondary"
                onClick={() => setMovieFilter(null)}
                disabled={movieFilter === null}
              />
            </div>
            <div style={{ maxHeight: panelHeight ? panelHeight : 400, overflowY: 'auto' }}>
              <TicketsTable tickets={filteredTickets} maxHeight={panelHeight} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
