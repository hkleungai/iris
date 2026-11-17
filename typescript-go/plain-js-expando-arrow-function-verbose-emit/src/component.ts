// src/component.ts
export function FunctionComponent(props: { x: number; y: number; z: number; }) {
    return null;
}
FunctionComponent.args = { x: 3, y: 4, z: 5 };

export const ArrowComponent = (props: { x: number; y: number; z: number; }) => {
    return null;
}
ArrowComponent.args = { x: 5, y: 12, z: 13 };
