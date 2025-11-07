import { Toolbar } from 'primereact/toolbar';

export default function AppToolbar() {
    const centerContent = (
        <div className="text-center fw-bold">
            Sansamark
        </div>
    );

    return <Toolbar className="mb-2" center={centerContent} />;
}