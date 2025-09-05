import React, { createContext, useContext, useMemo, useReducer } from 'react';


const SelectionContext = createContext(null);


function reducer(state, action) {
switch (action.type) {
case 'TOGGLE': {
const next = new Map(state.selected);
if (next.has(action.id)) next.delete(action.id); else next.set(action.id, true);
return { selected: next };
}
case 'ADD': {
const next = new Map(state.selected);
next.set(action.id, true);
return { selected: next };
}
case 'REMOVE': {
const next = new Map(state.selected);
next.delete(action.id);
return { selected: next };
}
case 'CLEAR': {
return { selected: new Map() };
}
default:
return state;
}
}


export function SelectionProvider({ children }) {
const [state, dispatch] = useReducer(reducer, { selected: new Map() });


const api = useMemo(() => ({
selectedMap: state.selected,
isSelected: (id) => state.selected.has(id),
selectedIds: () => Array.from(state.selected.keys()),
toggle: (id) => dispatch({ type: 'TOGGLE', id }),
add: (id) => dispatch({ type: 'ADD', id }),
remove: (id) => dispatch({ type: 'REMOVE', id }),
clear: () => dispatch({ type: 'CLEAR' }),
}), [state.selected]);


return (
<SelectionContext.Provider value={api}>{children}</SelectionContext.Provider>
);
}


export const useSelection = () => useContext(SelectionContext);