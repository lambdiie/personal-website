interface WindowProps {
	id: string; // crypto.randomUUID()
	appMeta: AppMeta;
	zIndex: number;
	children?: React.ReactNode;
}
