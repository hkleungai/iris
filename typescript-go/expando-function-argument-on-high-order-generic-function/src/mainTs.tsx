import React from 'react';
import PropTypes from 'prop-types';

function FunctionComponent() { return <div></div>; }
FunctionComponent.propTypes = { num: PropTypes.number };

const ArrowComponent = () => { return <div></div>; }
ArrowComponent.propTypes = { num: PropTypes.number };

function withCustomDisplayName<T extends React.FC>(Component: T) {
    Component.displayName = `${Component.displayName}WithCustomDisplayName`
    return Component;
}

export const FunctionComponentWithText = withCustomDisplayName(FunctionComponent);
export const ArrowComponentWithText = withCustomDisplayName(ArrowComponent);
export const FunctionComponentMemoized = React.memo(FunctionComponent);
export const ArrowComponentMemoized = React.memo(ArrowComponent);
