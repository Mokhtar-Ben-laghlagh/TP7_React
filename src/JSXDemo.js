// withTimestamp.js
import React from 'react';

function withTimestamp(WrappedComponent) {
    return function WithTimestamp(props) {
        const timestamp = new Date().toLocaleString();

        return (
            <div>
                <small style={{ color: '#666', fontSize: '0.8em' }}>
                    Rendu le : {timestamp}
                </small>
                <WrappedComponent {...props} />
            </div>
        );
    };
}

export default withTimestamp;