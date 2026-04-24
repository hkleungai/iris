// main.tsx
import React from 'react';
import { C1, C2, C3 } from './lib.js';

const track = React.useRef(null);
<C1 ref={(e) => { track.current = e; }} />;

<C2 />;

const { value } = React.useContext(C3);
