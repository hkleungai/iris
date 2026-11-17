import React from 'react';
import PropTypes from 'prop-types';

function FunctionComponent(props: { name: string }) {
    return <h1>Hello, {props.name}</h1>;
}

FunctionComponent.propTypes = {
    name: PropTypes.string.isRequired
};

export const FunctionComponentAlias = FunctionComponent;

const ArrowComponent = (props: { name: string }) => {
    return <h1>Hello, {props.name}</h1>;
}

ArrowComponent.propTypes = {
    name: PropTypes.string.isRequired
};

export const ArrowComponentAlias = ArrowComponent;
