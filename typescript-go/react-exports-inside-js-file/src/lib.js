// lib.js
import React from 'react';
import { compose } from 'redux';
import { connect } from 'react-redux';

/** @type {React.FC<{ domRef: unknown }>} */
let C0 = () => null;
export const C1 = React.forwardRef((props, ref) => <C0 domRef={ref} {...props} />);

export const C2 = compose(connect(), hoc())(C1);

// @ts-ignore
export const C3 = React.createContext();

function hoc() {
    // @ts-ignore
    return (Component) => {
        return class extends React.Component {
            /** @override */
            render() {
                return <Component {...this.props} />;
            }
        };
    };
};
