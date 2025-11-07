import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Panel } from 'primereact/panel';
import { dayOptions, movieOptions } from './TicketOptions';

const getLabel = (options, value) => {
    const found = options.find(opt => opt.value === value);
    return found ? found.label : value;
};

const getMovieLabels = (values) => {
    if (!values) return '';
    if (Array.isArray(values)) {
        return values.map(val => getLabel(movieOptions, val)).join(', ');
    }
    return getLabel(movieOptions, values);
};

export default function TicketsTable({ tickets, maxHeight }) {
    return (
        <Panel header="Tickets Registrados" className="mb-4">
            <div style={{ maxHeight: maxHeight ?? 400, overflowY: 'auto' }}>
                <DataTable value={tickets} emptyMessage="No hay tickets registrados">
                    <Column
                        field="day"
                        header="Día"
                        body={rowData => getLabel(dayOptions, rowData.day)}
                    />
                    <Column
                        field="movies"
                        header="Película"
                        body={rowData => getMovieLabels(rowData.movies)}
                    />
                    <Column field="amount" header="Cantidad de Entradas" />
                    <Column field="valuePay" header="Valor a Pagar" />
                </DataTable>
            </div>
        </Panel>
    );
}