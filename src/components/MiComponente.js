import React, { useId } from 'react';

export const MiComponente = () => {
  const id = useId();
  const segundo_id = useId();
  const tercer_id = useId();

  console.log('Primer ID:', id);
  console.log('Segundo ID:', segundo_id);
  console.log('Tercer ID:', tercer_id);

  return (
    <div>
      <h1>Hook useID</h1>
      <input id={id} name="nombre" placeholder="Nombre" />
    </div>
  );
};
export default MiComponente;
