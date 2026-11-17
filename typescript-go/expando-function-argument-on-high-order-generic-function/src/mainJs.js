import React from 'react';
import PropTypes from 'prop-types';

function FunctionComponent() { return <div></div>; }
FunctionComponent.propTypes = { num: PropTypes.number };

const ArrowComponent = () => { return <div></div>; }
ArrowComponent.propTypes = { num: PropTypes.number };

/**
 * @template {React.FC} T
 * @param {T} Component
 * @return {T}
 */
function withCustomDisplayName(Component) {
    Component.displayName = `${Component.displayName}WithCustomDisplayName`
    return Component;
}

export const FunctionComponentWithText = withCustomDisplayName(FunctionComponent);
export const ArrowComponentWithText = withCustomDisplayName(ArrowComponent);
export const FunctionComponentMemoized = React.memo(FunctionComponent);
export const ArrowComponentMemoized = React.memo(ArrowComponent);
