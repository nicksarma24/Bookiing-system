import dynamic from 'next/dynamic';

const BookingsClient = dynamic(() => import('./Client'), { ssr: false });

export default function BookingsPage() {
	return <BookingsClient />;
}


