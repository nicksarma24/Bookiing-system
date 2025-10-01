import dynamic from 'next/dynamic';

const DriversClient = dynamic(() => import('./Client'), { ssr: false });

export default function DriversPage() {
	return <DriversClient />;
}


