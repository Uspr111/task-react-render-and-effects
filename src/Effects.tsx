import { useEffect, useState } from 'react';
import { subscribe, unsubscribe } from './resources/API';

export function Effects(props: { sourceId: string }) {
    return <Source key={props.sourceId} sourceId={props.sourceId} />;
}

function Source({ sourceId }: { sourceId: string }) {
    const [message, setMessage] = useState(-1);

    useEffect(() => {
        subscribe(sourceId, setMessage);
        return () => unsubscribe(sourceId, setMessage);
    }, [sourceId]);

    return <div>{sourceId}: {message}</div>;
}
