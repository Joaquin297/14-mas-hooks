import React, { useState } from 'react'
import { useMayus } from '../hooks/useMayus';

export const PruebasCustom = () => {

  const {estado,mayusculas,minusculas,concatenar} = useMayus("Jonathan Esquivel");
  
  return (
    <div>
      <h1>probando componentes personalizados</h1>
          <h2>{estado}</h2>

      <button onClick={mayusculas}>poner en mayusculas</button>
      <button onClick={minusculas}>poner en minusculas</button>
      <button onClick={e => concatenar(" WEB-probando hooks personalizados")}>poner en concatenar</button>

    </div>

  );
}
export default PruebasCustom;