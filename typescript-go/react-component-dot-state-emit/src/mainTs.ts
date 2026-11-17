import React from 'react';
import PropTypes from 'prop-types';

export class C1 extends React.Component {
    static propTypes = {
        text: PropTypes.string.isRequired,
    }

    state = { count: 0 };
}

export class C2 extends React.Component {
    static propTypes = {
        text: PropTypes.string.isRequired,
    }

    constructor() {
        super({});
        this.state = { count: 0 };
    }
}
