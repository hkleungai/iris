// src/main.js
import React from 'react';

/**
 * @param {Object} args
 * @param {string} [args.text]
 */
function Internal(args) {
    return <div>{args.text || 'Internal text'}</div>
}
Internal.args = {};

export const PublicInternalBinding = Internal.bind({});
PublicInternalBinding.args = { text: 'bind text' };

/**
 * @param {Object} args
 * @param {string} [args.text]
 */
export function Exported(args) {
    return <div>{args.text || 'Exported text'}</div>
}
Exported.args = {};

export const PublicExportedBinding = Exported.bind({});
PublicExportedBinding.args = { text: 'bind text' };
