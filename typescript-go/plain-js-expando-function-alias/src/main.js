import React from 'react';
import PropTypes from 'prop-types';

/**
 * @param {Object} props
 * @param {string} props.name
 */
function FunctionComponent(props) {
    return <h1>Hello, {props.name}</h1>;
}

FunctionComponent.propTypes = {
    name: PropTypes.string.isRequired
};

export const FunctionComponentAlias = FunctionComponent;

/**
 * @param {Object} props
 * @param {string} props.name
 */
const ArrowComponent = (props) => {
    return <h1>Hello, {props.name}</h1>;
}

ArrowComponent.propTypes = {
    name: PropTypes.string.isRequired
};

export const ArrowComponentAlias = ArrowComponent;
