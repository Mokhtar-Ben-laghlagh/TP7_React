import React from 'react';

function withTimestamp(WrappedComponent) {
    return function WithTimestamp(props) {
        const timestamp = new Date().toLocaleString('fr-FR', {
            dateStyle: 'medium',
            timeStyle: 'short',
        });

        return (
            <div>
                <div className="timestamp">
                    Rendu le {timestamp}
                </div>
                <WrappedComponent {...props} />
            </div>
        );
    };
}

export default withTimestamp;