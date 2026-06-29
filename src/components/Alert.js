import React from 'react';

export default function Alert(props) {

    if (props.alert === null) {
        return null;
    }

    return (
        <div
            style={{
                position: "fixed",
                top: "20px",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 9999,
                width: "fit-content",
                minWidth: "55%",
                maxWidth: "90%"
            }}
        >
            <div
                className={`alert alert-${props.alert.type} shadow`}
                role="alert"
            >
                {props.alert.msg}
            </div>
        </div>
    );
}