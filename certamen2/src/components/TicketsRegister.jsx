import { useState, useRef } from "react";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";
import { InputNumber } from "primereact/inputnumber";
import { InputText } from "primereact/inputtext";
import { ListBox } from "primereact/listbox";
import { Panel } from "primereact/panel";
import { SelectButton } from "primereact/selectbutton";
import { dayOptions, paymentOptions, movieOptions } from './TicketOptions';

export default function TicketsRegister({ onAddTicket, toast }) {
    const [day, setDay] = useState(null);
    const [payment, setPayment] = useState(null);
    const [amount, setAmount] = useState(null);
    const [city, setCity] = useState('');
    const [selectedMovie, setSelectedMovie] = useState(null);
    const formRef = useRef(null);

    const submit = () => {
        const errors = [];
        if (!day) errors.push('Día de la semana');
        if (!payment) errors.push('Tipo de pago');
        if (!amount || amount < 1) errors.push('Cantidad de entradas');
        if (!city.trim()) errors.push('Ciudad');
        if (!selectedMovie) errors.push('Película');

        if (errors.length) {
            toast.current.show({
                severity: 'error',
                summary: 'Error',
                detail: `Campos inválidos: ${errors.join(', ')}`,
                life: 4000
            });
            return;
        }

        const valuePay = amount * 5000;

        onAddTicket({ day, payment, amount, city: city.trim(), movies: selectedMovie, valuePay });
        setDay(null);
        setPayment(null);
        setAmount(null);
        setCity('');
        setSelectedMovie(null);
    };

    const onSubmit = (e) => {
        e.preventDefault();
        submit();
    };

    return (
        <Panel header="Registrar Ticket">
            <form ref={formRef} className="d-flex flex-column gap-3" onSubmit={onSubmit}>
                <Dropdown
                    value={day}
                    options={dayOptions}
                    onChange={(e) => setDay(e.value)}
                    placeholder="Seleccionar día"
                    optionLabel="label"
                />
                <SelectButton
                    value={payment}
                    options={paymentOptions}
                    onChange={(e) => setPayment(e.value)}
                    optionLabel="label"
                /> 
                <InputNumber
                    value={amount}
                    onChange={(e) => setAmount(e.value)}
                    placeholder="Cantidad de entradas"
                    min={1}
                    useMinMax={true}
                    showButtons
                />
                <InputText
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Nombre de la ciudad"
                    required
                />
                <ListBox
                    value={selectedMovie}
                    onChange={(e) => setSelectedMovie(e.value)}
                    options={movieOptions}
                    placeholder="Seleccionar película"
                    optionLabel="label"
                />
                <Button
                    type="submit"
                    label="Comprar Entrada"
                    icon="pi pi-plus"
                />
            </form>
        </Panel>
    );
}